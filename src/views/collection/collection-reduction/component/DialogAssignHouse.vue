<template>
  <el-dialog
    title="减免对象"
    class="normal-dialog"
    lock-scroll
    :visible.sync="dialogVisible"
    width="1210px"
    @close="handleClick('cancel')"
  >
    <div class="panel-wrapper">
      <AssignHousePanelVue :data="noAssignHouses" @checkChange="leftCheckHouses = $event"></AssignHousePanelVue>
      <div class="button-wrapper">
        <el-button
          type="primary"
          icon="el-icon-arrow-right"
          :disabled="!leftCheckHouses.length"
          @click="transferToRight"
        ></el-button>
        <span></span>
        <el-button
          type="primary"
          icon="el-icon-arrow-left"
          :disabled="!rightCheckHouses.length"
          @click="transferToLeft"
        ></el-button>
      </div>
      <AssignHousePanelVue :data="assignedHouses" @checkChange="rightCheckHouses = $event"></AssignHousePanelVue>
    </div>

    <template v-slot:footer>
      <el-button type="primary" @click="handleClick('save')" :loading="disableSubmit">保存</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </template>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import api from '../constant/api';
  import AssignHousePanelVue from './AssignHousePanel.vue';

  export default {
    name: 'DialogAssignHouse',
    components: { AssignHousePanelVue },
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        // 禁止重复提交
        disableSubmit: false,
        /* ---- table 相关 ----*/
        isLoading: false,
        assignedHouses: [],
        noAssignHouses: [],
        leftCheckHouses: [],
        rightCheckHouses: [],
      };
    },
    async created() {
      await this.getAssignHouseList();
      // this.initTableData = formatObj(this.tableData, { label: 'name', value: 'id' });
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async getAssignHouseList() {
        const [{ data: assignedHouses }, { data: noAssignHouses }] = await Promise.all([
          api.baseApi(
            {
              reduceRuleId: this.updateRow?.id,
              projectId: this.updateRow?.projectId,
            },
            'getAssignedHouses'
          ),
          api.baseApi(
            {
              reduceRuleId: this.updateRow?.id,
              projectId: this.updateRow?.projectId,
            },
            'getNoAssignHouses'
          ),
        ]);
        this.assignedHouses = assignedHouses;
        this.noAssignHouses = noAssignHouses;
      },
      transferToRight() {
        this.noAssignHouses = this.noAssignHouses.filter(
          (item) => !this.leftCheckHouses.find((i) => i.value === `${item.buildingId}-${item.chargeObjectId}`)
        );
        this.assignedHouses = [...this.assignedHouses, ...this.leftCheckHouses];
      },
      transferToLeft() {
        this.assignedHouses = this.assignedHouses.filter(
          (item) => !this.rightCheckHouses.find((i) => i.value === `${item.buildingId}-${item.chargeObjectId}`)
        );
        this.noAssignHouses = [...this.noAssignHouses, ...this.rightCheckHouses];
      },

      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.disableSubmit = true;
            try {
              await api.baseApi(
                {
                  id: this.updateRow.id,
                  items: this.assignedHouses.map((item) => ({ ...item, chargeObjectName: item.fullName })),
                },
                'assignHouse'
              );
              this.$message.success('操作成功');
              this.$emit('input', false);
            } catch (error) {
              this.disableSubmit = false;
            }
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
<style lang="scss" scoped>
  .panel-wrapper {
    display: flex;
    align-items: center;
  }
  .button-wrapper {
    padding: 0 20px;
    display: flex;
    flex-direction: column;
    row-gap: 10px;
  }
</style>
