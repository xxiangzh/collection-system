<template>
  <el-dialog
    title="添加分摊对象"
    lock-scroll
    class="normal-dialog"
    custom-class="reset-style"
    append-to-body
    top="5vh"
    width="70%"
    :visible.sync="objectAddVisible"
    @close="handleClick('cancel')"
  >
    <div>
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        :btnList="formData.btnList"
        inline
        label-position="left"
        label-width="auto"
        @handleEvent="handleEvent"
        @handleClick="handleClick"
      />
    </div>
    <elm-table
      v-loading="isLoading"
      border
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      max-height="550"
      @pageChange="getTableList"
      @selection-change="handleSelectRow"
    />
    <!-- @handleClick="handleClick" -->
    <span slot="footer" class="flex-center">
      <el-button type="primary" @click="handleClick('save')">保 存</el-button>
      <el-button @click="handleClick('cancel')">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { QUERY_DATA } from '@/store/Enums';
  import { getTableData, saveAddRelation } from '../../service/interactors';
  import { OBJECT_LIST } from '../../constant/searchFields';
  import { COLUMNS_USAGE_ADD, COLUMNS_OTHER_ADD } from '../../constant/dialogColumns';

  export default {
    name: 'MeterDialogAdd',
    components: {},
    props: {
      // projectId: {
      //   type: Number || String,
      // },
      updateRow: {
        type: Object,
      },
    },
    data() {
      return {
        objectAddVisible: true,
        /* ---------------------- search 相关 ---------------------*/
        listTypeInfo: {
          buildingsList: [],
          floorList: [],
        },
        formData: {
          ref: null,
          data: {
            buildingName: '',
            floorNo: '',
            projectId: '',
            shareRuleId: '',
          },
          rules: {},
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
          fieldList: OBJECT_LIST,
        },
        /* ---------------------- table 相关 ---------------------*/
        tableData: [],
        total: 0,
        isLoading: false,
        params: QUERY_DATA,
        columns: [],
        selectRows: [],
      };
    },
    watch: {
      'updateRow.shareRuleType': {
        handler(val) {
          switch (val) {
            case 'SHTYPE04': // 按户表用量分摊
              this.columns = COLUMNS_USAGE_ADD;
              break;
            default:
              this.columns = COLUMNS_OTHER_ADD;
              break;
          }
        },
        immediate: true,
      },
    },
    mounted() {
      this.formData.data = {
        ...this.formData.data,
        projectId: this.updateRow.projectId,
      };
      this.getTableList();
      this.getBuildingList();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async getTableList() {
        const params = {
          ...this.params,
          ...this.formData.data,
          shareRuleId: this.updateRow.shareRuleId,
        };
        this.isLoading = true;
        const { records, total } = await getTableData(params, 'getOriginalObjPage');
        this.isLoading = false;
        this.tableData = records;
        this.total = total;
      },
      handleSelectRow(selection) {
        this.selectRows = selection;
      },
      async handleAdd() {
        if (!this.selectRows?.length) {
          this.$message.warning('请先勾选分摊对象！');
          return;
        }
        const list = this.selectRows.map((item) => {
          return {
            chargeObjectId: item.objId,
            chargeObjectType: item.objType,
          };
        });
        const params = {
          shareRuleId: this.updateRow.shareRuleId,
          list,
        };
        await saveAddRelation(params, 'addRelation');
        this.$emit('input', false);
        this.$emit('refreshTable');
      },

      // 获取楼栋列表
      async getBuildingList() {
        this.listTypeInfo.buildingsList = await this.getSelectData({
          apiName: 'buildingsList',
          params: { projectId: this.updateRow?.projectId },
          alias: { label: ['name', 'unitName'], value: 'id' },
        });
      },

      // 获取楼层列表
      async getFloorList() {
        this.listTypeInfo.floorList = await this.getSelectData({
          apiName: 'floorList',
          params: { id: this.formData.data.buildingId },
        });
      },
      handleEvent(ev) {
        switch (ev) {
          case 'buildingId':
            if (this.formData.data.buildingId) {
              this.getFloorList();
            } else {
              this.listTypeInfo.floorList = [];
              this.formData.data.floorNo = '';
            }
            break;

          default:
            break;
        }
      },

      async handleClick(evName) {
        switch (evName) {
          case 'search':
            this.getTableList();
            break;
          case 'reset':
            await this.formData.ref.resetFields();
            this.getTableList();
            break;
          case 'save':
            await this.handleAdd();
            break;
          case 'cancel':
            this.formData.ref.resetFields();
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
  .normal-dialog {
    .dialog-header {
      display: flex;
      justify-content: space-between;
      height: 30px;
      &-title {
        color: #1b355a;
        font-size: 16px;
        font-weight: 600;
        // margin-left: 14px;
      }
      &-account {
        font-size: 12px;
        .dialog-header-num {
          color: #2d73da;
        }
      }
    }
  }
</style>
