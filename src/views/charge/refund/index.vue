<template>
  <div>
    <search-form-prefix
      ref="search"
      :field-list="formData.fieldList"
      :list-type-info="listTypeInfo"
      :data="formData.data"
      @handleEvent="handleEvent"
    />
    <div class="table-content">
      <page-table @action="handleClick" />
    </div>
    <dialog-check v-if="dialogCheckData.show" v-model="dialogCheckData.show" :dialogData="dialogCheckData" />
    <no-edit-table v-if="dialogLogData.show" v-model="dialogLogData.show" :dialogData="dialogLogData"></no-edit-table>
    <dialog-refund
      v-if="dialogRefundData.show"
      v-model="dialogRefundData.show"
      :dialogData="dialogRefundData.data"
    ></dialog-refund>
    <DialogRefundPreview v-if="previewData.show" v-model="previewData.show" :dialogData="previewData"></DialogRefundPreview>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { FIELD_LIST } from './constant/fields';
  import { COLUMNS_DETAIL } from './constant/columns';

  import pageTable from './component/Table.vue';
  import DialogCheck from './component/DialogCheck.vue';
  import DialogRefund from './component/DialogRefund.vue';
  import DialogRefundPreview from '@/components/DialogRefundPreview/index.vue';

  export default {
    name: 'shareRule',

    components: {
      pageTable,
      DialogCheck,
      DialogRefund,
      DialogRefundPreview,
    },

    data() {
      return {
        listTypeInfo: {
          approveList: [], // 审核状态
        },
        formData: {
          ref: null,
          data: {},
          rules: {},
          fieldList: FIELD_LIST,
        },
        dialogCheckData: {
          show: false,
          title: '',
          data: [],
        },
        dialogLogData: {
          show: false,
          data: {},
        },
        dialogRefundData: {
          show: false,
          data: {},
        },
        previewData: {
          show: false,
        },
      };
    },

    mounted() {
      this.getSelect();
    },

    methods: {
      ...mapActions('deletes', ['deleteData']),
      ...mapActions('selects', ['getSelectData']),

      /**
       * @examine 确认
       * @logs 日志
       */
      handleClick(action, value) {
        switch (action) {
          case 'log':
            this.dialogLogData = {
              show: true,
              params: {
                serialNo: value.no,
              },
              showPagination: false,
              typeName: 'charge-logs',
            };
            break;
          case 'detail':
            this.dialogLogData = {
              show: true,
              title: '退款明细',
              params: {
                serialNo: value.no,
              },
              columns: COLUMNS_DETAIL,
              showPagination: false,
              typeName: 'get-refund-details',
              type: action,
            };
            break;
          case 'refund':
            this.dialogRefundData.show = true;
            this.dialogRefundData.data = { ...value };
            break;
          case 'invoicing':
            this.previewData = {
              show: true,
              data: {
                no: value?.no,
                type: 'RECEIPT',
                title: '查看收据',
              },
            };
            break;
          case 'examine':
            this.dialogCheckData = {
              ...this.dialogCheckData,
              ...value,
              show: true,
              title: '退款确认',
            };
            break;
          default:
            break;
        }
      },

      /* ---------------------- searchform 方法 ---------------------*/
      async getSelect() {
        // 确认状态
        this.listTypeInfo.approveList = await useDictionary('COFMST');
      },
      handleEvent(ev, val) {
        switch (ev) {
          case 'collectionTime':
            if (!val) {
              this.$refs.search.formData.data.chargeTimeStart = undefined;
              this.$refs.search.formData.data.chargeTimeEnd = undefined;
            } else {
              this.$refs.search.formData.data.chargeTimeStart = val[0];
              this.$refs.search.formData.data.chargeTimeEnd = val[1];
            }
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped></style>
