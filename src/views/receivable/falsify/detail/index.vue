<template>
  <div>
    <search-form-prefix
      :field-list="formData.fieldList"
      :list-type-info="listTypeInfo"
      :data="formData.data"
      @handleEvent="handleEvent"
      @init="init"
      v-if="showType !== 'dialog'"
    />
    <div class="table-content">
      <page-operation :params="batchParams" @action="handleTable" v-if="showType !== 'dialog'" />
      <page-table @action="handleTable" :showType="showType" :rowData="rowData" :typeName="typeName" />
    </div>
    <no-edit-table v-if="dialogLogData.show" v-model="dialogLogData.show" :dialogData="dialogLogData"></no-edit-table>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
    <DialogBatch v-if="dialogBatchData.show" v-model="dialogBatchData.show" :dialogData="dialogBatchData" />
  </div>
</template>

<script>
  // js
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { FIELD_LIST } from './constant/searchFields';
  import { COLUMNS_LOG, COLUMNS_DETAIL } from './constant/columns';
  import { customerStatusList } from '@/enums/commonEnum';

  // 组件
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogBatch from './component/DialogBatch.vue';

  export default {
    props: {
      showType: {
        type: String,
        default: '',
      },
      rowData: {
        type: Object,
        default: () => ({}),
      },
      typeName: {
        type: String,
        default: '',
      },
    },
    components: {
      pageTable,
      DialogForm,
      DialogBatch,
      pageOperation,
    },
    data() {
      const dialogOBJ = {};
      ['dialogLogData', 'dialogBatchData'].forEach((item) => {
        dialogOBJ[item] = {
          show: false,
          title: '',
          data: {},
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
          customerStatusList,
          buildingsList: [],
          penalAmountIdentTypeList: [
            {
              value: 0,
              label: '只显示为0的数据',
            },
            {
              value: 1,
              label: '只显示不为0的数据',
            },
            {
              value: 2,
              label: '显示所有数据',
            },
          ],
        },
        formData: {
          ref: null,
          data: {
            receivableMonthStartAndEnd: null,
            buildingIdList: [],
            penalAmountIdent: 1,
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
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('table', ['getTableData']),
      /**
       * @log 日志
       * @detail 现金详情
       * @reduction 调整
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
              data: {
                feeTypeLabel: '违约金',
                ...useProject(),
              },
              show: true,
              title: '批量调整',
              type: 'batch',
            };
            break;
          case 'householdReduce':
            this.dialogBatchData = {
              ...this.dialogBatchData,
              data: {
                feeTypeLabel: '违约金',
                ...useProject(),
              },
              show: true,
              title: '按户调整',
              type: 'household',
            };
            break;
          case 'checked':
            this.batchParams = {
              ...row,
              projectId: useProject().projectId,
            };
            break;
          default:
            break;
        }
      },
      handleEvent(ev, value) {
        if (ev === 'projectId') {
          this.getSelect(value);
        }
      },
      // ------------------searchForm-methods--------------

      // 获取下拉框数据
      async getSelect(projectId) {
        const [feeList, buildingsList] = await Promise.all([
          this.getSelectData({
            apiName: 'productList',
            params: { projectId },
          }),
          this.getSelectData({
            apiName: 'buildingsList',
            params: { projectId },
          }),
        ]);
        this.listTypeInfo = { ...this.listTypeInfo, feeList, buildingsList };
        // 重置参数
        this.formData.data = {
          ...this.formData.data,
          productId: '',
          buildingIdList: [],
        };
      },
      init() {
        this.getSelect(useProject().projectId);
      },
    },
  };
</script>
