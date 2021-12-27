<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="1195px"
    @close="handleClick('cancel')"
    top="20px"
  >
    <div class="pb-10 pl-30 pr-30" v-loading="isLoading">
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        :btnList="formData.btnList"
        @handleClick="getTableList"
        @handleEvent="handleEvent"
        label-width="140px"
        inline
        label-position="top"
      />
      <div class="sub-descript">
        <svg-icon name="warning"></svg-icon>
        应收调整金额<span> {{ amount }}</span>
        元
      </div>
      <elm-table
        border
        @pageChange="getTableList"
        :columns="columns"
        :data="tableData"
        :total="total"
        :listQuery.sync="params"
        :queryParams="GLOBAL.queryField"
        :highlight-current-row="false"
        @handleClick="handleClick"
        row-key="id"
        height="500px"
      />
      <div class="adjust-form" :style="{ marginTop: total <= 0 ? '20px' : '-30px' }">
        <div class="adjust-form-item">
          <div class="adjust-form-item__unit">
            <el-input-number
              v-model="form.ratio"
              :controls="false"
              :precision="2"
              placeholder="请输入调整比例"
              :min="0"
              :max="100"
              :style="{ width: '140px' }"
            >
            </el-input-number>
            <span>%</span>
          </div>
          <el-button type="primary" size="small" @click="handleCount('ratio')">批量比例</el-button>
        </div>
        <div class="adjust-form-item">
          <el-input-number
            v-model="form.amount"
            :controls="false"
            :precision="2"
            placeholder="请输入调整金额"
            :style="{ width: '140px' }"
          ></el-input-number>
          <el-button type="primary" size="small" @click="handleCount('amount')">批量金额</el-button>
        </div>
      </div>
    </div>
    <span slot="footer" class="flex-center">
      <el-button type="primary" @click="handleClick('save')">保存</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { QUERY_DATA } from '@/store/Enums';
  import { RULES, FIELD_LIST, COLUMNS } from '../constant/batchFields.js';
  import { batchTableList, batchSave, batchTotal } from '../service/interactors.js';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    computed: {
      dialogTitle() {
        return '批量应收调整';
      },
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          buildingsList: [],
          feeList: [],
        },
        form: {
          productId: '',
          buildingId: '',
          projectName: '',
          projectId: '',
          roomNo: '',
          ratio: undefined,
          amount: undefined,
        },
        formData: {
          ref: null,
          rules: RULES,
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
          fieldList: FIELD_LIST,
        },
        columns: COLUMNS,
        tableData: [],
        total: 0,
        params: QUERY_DATA,
        amount: 0,
        isLoading: false,
      };
    },
    async created() {
      const { projectId, projectName } = await useProject();
      this.form = {
        ...this.form,
        projectId,
        projectName,
      };
      this.getBuildingsList();
      this.listTypeInfo.feeList = await this.getSelectData({ apiName: 'feeList', params: { projectId } });
      this.getTableList();
      console.log(this.listTypeInfo.feeList, 'this.listTypeInfo.feeList');
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async getTableList() {
        this.isLoading = true;
        const data = await batchTableList({ ...this.form, ...this.params });
        this.total = data.total;
        this.tableData = data.records;
        this.isLoading = false;
        this.amount = await batchTotal(this.form);
      },
      async getBuildingsList() {
        this.listTypeInfo.buildingsList = await this.getSelectData({
          apiName: 'buildingsList',
          params: { projectId: this.form.projectId },
          alias: { label: ['name', 'unitName'], value: 'id' },
        });
      },
      handleCount(ev) {
        if (ev === 'ratio') {
          this.form.amount = undefined;
        } else {
          this.form.ratio = undefined;
        }
        this.getTableList();
      },
      async handleEvent(ev) {
        switch (ev) {
          case 'projectId':
            this.form.buildingId = '';
            this.getBuildingsList();
            break;
          default:
            break;
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            await batchSave(this.form);
            this.getTableList();
            this.$emit('input', false);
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
  ::v-deep .sub-descript {
    margin: 0 0 15px 0;
  }
  ::v-deep .adjust-form {
    display: flex;
    justify-content: left;
    &-item {
      display: flex;
      justify-content: left;
      margin-right: 15px;
      .el-input__inner {
        border-radius: 4px 0px 0px 4px;
      }
      .el-button {
        border-radius: 0px 4px 4px 0px;
        padding: 8px 15px;
      }
      &__unit {
        display: flex;
        justify-content: left;
        align-items: center;
        position: relative;
        span {
          position: absolute;
          right: 10px;
          font-size: 14px;
          color: #1b355a;
        }
      }
    }
  }
</style>
