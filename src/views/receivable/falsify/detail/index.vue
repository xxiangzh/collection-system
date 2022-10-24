<template>
  <div>
    <search-form-prefix :field-list="formData.fieldList" :list-type-info="listTypeInfo" :data="formData.data" />
    <div class="table-content">
      <page-operation :params="batchParams" @action="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <no-edit-table v-if="dialogLogData.show" v-model="dialogLogData.show" :dialogData="dialogLogData"></no-edit-table>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
    <!-- <DialogBatch v-if="dialogBatchData.show" v-model="dialogBatchData.show" :dialogData="dialogBatchData" /> -->
    <BatchBySpaceDialog
      v-if="dialogBatchData.show"
      v-model="dialogBatchData.show"
      :dialogData="dialogBatchData"
      @getRightTable="getRightTable"
      @onSubmit="onBatchSubmit"
      :alias="{
        adjustAmount: 'deductionAmount',
        amount: 'penalAmount',
      }"
    />
  </div>
</template>

<script>
  // js
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { FIELD_LIST } from './constant/searchFields';
  import { COLUMNS_LOG, COLUMNS_DETAIL } from './constant/columns';
  import Api from './service/api';

  // 组件
  import BatchBySpaceDialog from '@/components/BatchBySpaceDialog/index.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import DialogForm from './component/DialogForm.vue';
  // import DialogBatch from './component/DialogBatch.vue';

  export default {
    components: {
      pageTable,
      DialogForm,
      // DialogBatch,
      pageOperation,
      BatchBySpaceDialog,
    },
    data() {
      const dialogOBJ = {};
      ['dialogLogData', 'dialogBatchData'].forEach((item) => {
        dialogOBJ[item] = {
          show: false,
          title: '',
          type: '',
          feeTypeLabel: '违约金',
          data: {},
          rightTableData: [],
        };
      });
      return {
        ...dialogOBJ,
        dialogShow: false,
        uData: null,

        // ----------------------searchForm-data-------------------------------
        listTypeInfo: {
          penalStatusList: [
            {
              value: 0,
              label: '未缴清',
            },
            {
              value: 1,
              label: '已缴清',
            },
          ], // 状态
          feeList: [], // 收费项
        },
        formData: {
          ref: null,
          data: {
            receivableMonthStartAndEnd: null,
          },
          rules: {},
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
          fieldList: FIELD_LIST,
        },
        batchParams: {
          isSelected: false,
        },
      };
    },
    mounted() {
      this.getSelect();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('table', ['getTableData']),
      async getRightTable(value) {
        const { data } = await Api.baseApi({ ...value, projectId: useProject().projectId }, 'penalList');
        this.dialogBatchData.rightTableData = data;
      },
      async onBatchSubmit(list) {
        const params = list.filter((i) => i.penalAmount > 0 && i.deductionAmount > 0);
        await Api.baseApi(params, 'batchReduction');
        this.$message.success('提交成功');
        this.dialogBatchData.show = false;
        this.$store.dispatch(`table/getTableData`);
      },
      /**
       * @log 日志
       * @detail 现金详情
       * @reduction 减免
       * @batchReduce 批量减免
       * @checked 部分勾选
       */
      handleTable(action, row) {
        switch (action) {
          case 'log':
            this.dialogLogData = {
              show: true,
              params: {
                penalId: row.penalId,
              },
              columns: COLUMNS_LOG,
              showPagination: false,
              typeName: 'penal-log',
            };
            break;
          case 'detail':
            this.dialogLogData = {
              show: true,
              params: {
                penalId: row.penalId,
                penalCode: row.penalCode,
                projectId: useProject().projectId,
              },
              columns: COLUMNS_DETAIL,
              showPagination: false,
              typeName: 'penal-detail',
              width: '1100px',
              title: '违约金额明细',
            };
            break;
          case 'reduction':
            this.uData = row;
            this.dialogShow = true;
            break;
          case 'batchReduce':
            this.dialogBatchData = {
              ...this.dialogBatchData,
              show: true,
              title: '批量减免',
            };
            break;
          case 'checked':
            this.batchParams = row;
            break;
          default:
            break;
        }
      },

      // ------------------searchForm-methods--------------

      // 获取下拉框数据
      async getSelect() {
        this.listTypeInfo.feeList = await this.getSelectData({
          apiName: 'productList',
          params: { projectId: useProject().projectId },
        });
      },
    },
  };
</script>
