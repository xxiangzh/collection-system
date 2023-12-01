<template>
  <el-dialog
    :title="dialogTitle"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="1000px"
    append-to-body
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      label-width="80px"
      @handleEvent="handleChange"
      inline
    />
    <elm-table
      border
      :columns="columns"
      :data="tableData"
      :highlight-current-row="false"
      :showPagination="false"
      :max-height="500"
      @selection-change="handleSelectionChange"
      ref="multipleTable"
      @select-all="handleSelectAll"
    />
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick :disabled="isTableDisabled">开发票</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>

    <dialog-voucher-split v-if="dialog.show" v-model="dialog.show" :updateRow="dialog.uData" />
  </el-dialog>
</template>

<script lang="jsx">
  import DialogVoucherSplit from './DialogVoucherSplit.vue';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import Api from '../service/api';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    components: {
      DialogVoucherSplit,
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          voucherList: [],
          customerList: [],
          allCustomerList: [],
        },
        form: {
          invoiceType: '',
          customerId: '',
        },
        formData: {
          ref: null,
          rules: [],
          fieldList: [
            {
              label: '票据类型',
              value: 'invoiceType',
              type: 'select',
              list: 'voucherList',
              required: true,
              event: 'invoiceType',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            {
              label: '客户名称',
              value: 'customerId',
              type: 'select',
              list: 'customerList',
              required: true,
              event: 'customerId',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
          ],
        },
        columns: [
          {
            type: 'selection',
            minWidth: '50px',
            selectable: (row) => row.isInvoice && row.residueAmount > 0,
          },
          {
            label: '收费项',
            prop: 'productName',
          },
          {
            label: '实收金额',
            prop: 'totalPaidAmount',
            showOverflowTooltip: true,
          },
          {
            label: '已开金额',
            prop: 'invoicedAmount',
            showOverflowTooltip: true,
          },
          {
            label: '剩余可开',
            prop: 'residueAmount',
            showOverflowTooltip: true,
          },
          {
            label: '本次开具金额',
            prop: 'amount',
            showOverflowTooltip: true,
            render: (h, { row }) => {
              return (
                <el-input-number
                  size="mini"
                  controls={false}
                  v-model={row.amount}
                  style={{ width: '100%' }}
                  min={0}
                  max={row.residueAmount}
                  disabled={row.residueAmount <= 0 || !row.isInvoice}
                  precision={2}
                ></el-input-number>
              );
            },
          },

          {
            label: '操作',
            width: 100,
            prop: 'name',
            fixed: 'right',
            hidden: true,
            render: (h, { row }) => {
              return (
                <el-button
                  type="text"
                  size="medium"
                  on-click={() => this.handleRowClick(row)}
                  disabled={row.residueAmount <= 0 || !row.isInvoice}
                >
                  分拆开票
                </el-button>
              );
            },
          },
        ],
        tableData: [],
        dialog: {
          show: false,
          uData: {},
        },
        multipleSelection: [],
        isTableDisabled: false,
      };
    },
    computed: {
      dialogTitle() {
        return '开发票';
      },
    },
    async created() {
      this.init();
      this.getTable();
    },
    methods: {
      async init() {
        useDictionary('INVCTP').then((data) => {
          this.listTypeInfo.voucherList = data;
        });
        const { data: allCustomerList } = await Api.coreApi(
          { id: this.updateRow.chargeObjectId, type: this.updateRow.chargeObjectType, projectId: this.updateRow.projectId },
          'customer-list'
        );
        this.listTypeInfo.allCustomerList = allCustomerList;
      },
      getTable() {
        Api.baseApi({ serialNoList: [this.updateRow.no] }, 'charge-list').then((res) => {
          this.tableData = res.data.map((i) => ({
            ...i,
            residueAmount: this.Big(i.totalPaidAmount).minus(i.invoicedAmount).toNumber(),
            amount: this.Big(i.totalPaidAmount).minus(i.invoicedAmount).toNumber(),
          }));
          this.$nextTick(() => {
            this.handleSelectAll();
          });
        });
      },
      handleSelectAll() {
        this.isTableDisabled = !this.tableData.some((row) => row.isInvoice && row.residueAmount > 0);
        if (this.isTableDisabled) {
          this.$refs.multipleTable.clearSelection();
        } else {
          this.tableData.forEach((row) => {
            if (row.isInvoice && row.residueAmount > 0) {
              this.$refs.multipleTable.toggleRowSelection(row);
            }
          });
        }
      },
      handleSelectionChange(val) {
        this.multipleSelection = val;
      },
      async handleChange(ev) {
        switch (ev) {
          case 'invoiceType':
            [
              'customerId',
              'customerName',
              'customerType',
              'invoiceTitle',
              'invoiceTaxIdNo',
              'invoiceBankAccountName',
              'invoiceBankAccountNo',
              'invoiceBankName',
              'invoiceAddress',
              'invoicePhone',
            ].forEach((i) => {
              this.form[i] = '';
            });
            this.listTypeInfo.customerList = this.listTypeInfo.allCustomerList
              .filter((item) => item.invoiceType === this.form.invoiceType)
              .map((i) => ({
                value: i.id,
                label: i.name,
                customerType: i.type,
                ...i,
              }));
            break;
          case 'customerId':
            const selectI = this.listTypeInfo.customerList.find((i) => i.value === this.form.customerId);
            this.form.customerName = selectI.label;
            this.form.customerType = selectI.customerType;
            this.form.invoiceTitle = selectI.invoiceTitle;
            this.form.invoiceTaxIdNo = selectI.invoiceTaxIdNo;
            this.form.invoiceBankName = selectI.invoiceBankName;
            this.form.invoiceBankAccountNo = selectI.invoiceBankAccountNo;
            this.form.invoiceBankAccountName = selectI.invoiceBankAccountName;
            this.form.invoiceAddress = selectI.invoiceAddress;
            this.form.invoicePhone = selectI.invoicePhone;
            break;
          default:
            break;
        }
      },
      async handleClick(key) {
        switch (key) {
          case 'cancel':
            this.$emit('input', false);
            break;
          case 'save':
            await this.formData.ref.validate();
            if (!this.multipleSelection.length) {
              this.$message.error('请选择收费项！');
              return false;
            }
            const verify = this.multipleSelection.find((i) => !i.amount);
            if (verify) {
              this.$message.error('请输入开票金额');
              return false;
            }
            const params = {
              projectId: this.updateRow.projectId,
              orderList: [
                {
                  head: this.form,
                  itemList: this.multipleSelection,
                },
              ],
            };
            const { data } = await Api.baseApi(params, 'voucher-issue');
            window.open(data, '_blank');
            // Api.baseApi({}, 'kplogin').then((res) => {
            //   window.open(res.data, '_blank');
            // });
            break;
          default:
            break;
        }
      },
      handleRowClick(row) {
        this.dialog.show = true;
        this.dialog.uData = {
          ...row,
          projectName: this.updateRow.projectName,
          projectId: this.updateRow.projectId,
          ...this.updateRow,
        };
      },
    },
  };
</script>
