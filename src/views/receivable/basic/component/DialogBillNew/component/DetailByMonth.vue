<template>
  <div>
    <!-- <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfoList"
      :btnList="formData.btnList"
      @handleClick="handleClick"
      inline
      label-width="auto"
    ></elm-form> -->
    <!-- sumUpFields.length > 0 && tableData.length > 0 -->
    <VxeTableTemplate
      ref="table"
      :table-data="tableData"
      :tableColumns="tableColumns"
      :is-loading="tableLoading"
      :pad="15"
      :maxHeight="580"
      :isShowPager="false"
      :showFooter="false"
      :sumUpFields="sumUpFields"
      row-key="id"
    />
  </div>
</template>

<script>
  import columnsObj from '../constant/columns.jsx';
  import { formatTime } from '@/utils/util';

  export default {
    props: ['data'],
    data() {
      return {
        formData: {
          ref: null,
          data: {},
          rules: {},
          fieldList: [
            {
              label: '收费项',
              value: 'productId',
              type: 'select',
              list: 'productIdList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                multiple: true,
                collapseTags: true,
              },
            },
            {
              label: '应收月份',
              value: 'receivableMonth',
              type: 'select',
              list: 'receivableMonthList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                multiple: true,
                collapseTags: true,
              },
            },
            {
              type: 'button',
              className: 'form-item--btns',
            },
          ],
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
        },
        tableLoading: false,
        tableColumns: columnsObj.DETAIL_COLUMNS.map((item) => ({
          ...item,
          title: item.label,
          field: item.prop,
        })),
        tableData: [],
        filterData: {},
      };
    },
    computed: {
      tableFilteredData() {
        const { productId, receivableMonth } = this.filterData;
        return this.data
          .filter((item) => {
            return (
              (!productId?.length || productId.includes(item.productId)) &&
              (!receivableMonth?.length || receivableMonth.includes(item.receivableMonth))
            );
          })
          .map((item) => ({
            ...item,
            balanceAmount: '',
            penalAmount: '',
            advanceAmount: '',
          }));
      },
      sumUpFields() {
        return this.tableColumns.map((item) => item.field).filter((field) => field !== 'operation');
      },
      listTypeInfoList() {
        const productIdList = {};
        const receivableMonthList = {};
        this.data.forEach((item) => {
          if (!productIdList[item.productId]) {
            productIdList[item.productId] = {
              label: item.productName,
              value: item.productId,
            };
          }
          if (!receivableMonthList[item.receivableMonth]) {
            receivableMonthList[item.receivableMonth] = {
              label: formatTime(item.receivableMonth, '{y}-{m}'),
              value: item.receivableMonth,
            };
          }
        });
        return {
          productIdList,
          receivableMonthList,
        };
      },
    },
    watch: {
      tableFilteredData: {
        handler(data) {
          this.$nextTick(() => {
            this.tableData = data;
          });
        },
        immediate: true,
      },
      tableData: {
        handler() {
          let payAmount = this.Big(0);
          this.tableData.forEach((item) => {
            payAmount = payAmount.plus(item.balanceAmount || 0).plus(item.penalAmount || 0);
            const advanceAmount = this.Big(item.balanceAmount || 0).minus(item.totalBalanceAmount);
            item.advanceAmount = advanceAmount.gte(0) ? advanceAmount.toFixed(2) : '0.00';
          });
          this.$emit('payAmount', payAmount.toFixed(2));
          this.$refs.table?.$refs.xTable?.updateFooter();
        },
        deep: true,
      },
    },
    methods: {
      handleClick(evName) {
        switch (evName) {
          case 'search':
            this.filterData = { ...this.formData.data };
            break;

          default:
            break;
        }
      },
      getTableData() {
        return this.tableData;
      },
    },
  };
</script>

<style></style>
