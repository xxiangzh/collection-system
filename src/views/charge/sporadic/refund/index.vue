<template>
  <div>
    <search-form-prefix
      :field-list="formData.fieldList"
      :list-type-info="listTypeInfo"
      :data="formData.data"
      @handleEvent="handleEvent"
      @init="init"
    />
    <div class="table-content">
      <page-operation />
      <page-table @action="handleTable" />
    </div>
    <no-edit-table v-if="dialogLogData.show" v-model="dialogLogData.show" :dialogData="dialogLogData"></no-edit-table>
    <dialog-refund v-if="dialogShow" v-model="dialogShow" :update-row="rowData"></dialog-refund>
    <DialogRefundPreview v-if="previewData.show" v-model="previewData.show" :dialogData="previewData"></DialogRefundPreview>
  </div>
</template>

<script>
  // js
  import { mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { FIELD_LIST } from './constant/searchFields';
  import { COLUMNS_DETAIL } from './constant/columns';
  import { handleRefund } from './service/interactors';
  import { customerStatusList } from '@/enums/commonEnum';
  import { useProject } from '@/hooks/event/useProject';

  // 组件
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import DialogRefund from './component/DialogRefund.vue';
  import DialogRefundPreview from '@/components/DialogRefundPreview/index.vue';

  export default {
    components: {
      pageTable,
      pageOperation,
      DialogRefund,
      DialogRefundPreview,
    },
    data() {
      return {
        dialogShow: false,
        rowData: null,
        dialogLogData: {
          show: false,
          data: {},
        },
        previewData: {
          show: false,
        },

        // ----------------------searchForm-data-------------------------------
        listTypeInfo: {
          approveList: [], // 审批状态
          customerStatusList,
          categoryList: [],
          productList: [],
        },
        formData: {
          ref: null,
          data: {
            categoryIdList: [],
            productIdList: [],
          },
          rules: {},
          fieldList: FIELD_LIST,
        },
      };
    },
    created() {},
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('table', ['getTableData']),
      /**
       * @withdraw 撤回
       * @log 日志
       * @detail 收费详情
       */
      handleTable(action, row) {
        switch (action) {
          case 'log':
            this.dialogLogData = {
              show: true,
              params: {
                serialNo: row.no,
              },
              showPagination: false,
              typeName: 'charge-logs',
            };
            break;
          case 'detail':
            this.dialogLogData = {
              show: true,
              title: '查看收费详情',
              params: {
                serialNo: row.chargeSerialNo,
              },
              type: action,
              columns: COLUMNS_DETAIL,
              showPagination: false,
              typeName: 'view-charge-odd-detail',
              width: '1200px',
            };
            break;
          case 'withdraw':
            this.$confirm('确定要撤回此数据退款请求？撤回之后，此数据将失效。', '撤回确认', {
              customClass: 'danger-msg',
              center: true,
            }).then(async () => {
              await handleRefund({
                confirmResult: 'CANCELED',
                serialNos: [row.no],
              });
              await this.getTableData();
            });
            break;
          case 'invoicing':
            this.previewData = {
              show: true,
              title: '查看收据',
              data: {
                no: row?.no,
                type: 'RECEIPT',
              },
            };
            break;
          default:
            break;
        }
      },

      // ------------------searchForm-methods--------------

      // 获取下拉框数据
      async init() {
        const [approveList, categoryList] = await Promise.all([
          await useDictionary('COFMST'),
          this.getSelectData({
            apiName: 'categoryListSimple',
            alias: { label: 'name', value: 'id' },
            params: {
              orderBuzCodeList: ['03'],
            },
          }),
          this.getSelect1(useProject().projectId),
        ]);
        this.listTypeInfo = { ...this.listTypeInfo, approveList, categoryList };
      },
      // 获取下拉框数据
      async getSelect1(projectId) {
        const [productList] = await Promise.all([
          this.getSelectData({
            apiName: 'productListSimple',
            alias: { label: 'productName', value: 'productId' },
            params: { projectId, categoryIdList: this.formData.data.categoryIdList, orderBuzCodeList: ['03'] },
          }),
        ]);
        this.listTypeInfo = { ...this.listTypeInfo, productList };
        // 重置参数
        this.formData.data = {
          ...this.formData.data,
          productIdList: [],
        };
      },
      handleEvent(ev, val) {
        switch (ev) {
          case 'chargeTime':
            if (!val) {
              this.$set(this.formData.data, 'chargeTimeStart', undefined);
              this.$set(this.formData.data, 'chargeTimeEnd', undefined);
              return;
            }
            this.$set(this.formData.data, 'chargeTimeStart', val[0]);
            this.$set(this.formData.data, 'chargeTimeEnd', val[1]);
            break;
          case 'projectId':
            this.getSelect1(val);
            break;
          case 'categoryIdList':
            this.getSelect1(this.formData.data.projectId);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
