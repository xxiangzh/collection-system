<template>
  <div>
    <el-dialog
      @close="$emit('input', false)"
      title="预收余额"
      lock-scroll
      class="normal-dialog dialogReceivableDetail"
      :visible.sync="dialogVisible"
      width="1200px"
      top="30px"
    >
      <div>
        <div class="project mb-25">{{ form.projectName }}-{{ form.chargeObjectName }}</div>
        <el-row class="dialogReceivableDetail-table">
          <el-col :span="7">
            <elm-table
              :columns="columns"
              :data="tableData"
              highlight-current-row
              :showPagination="false"
              @current-change="advanceDetailsHistory"
              height="550"
              key="receivableMonth"
              class="dialogReceivableDetail-table-l"
              ref="singleTable"
              v-loading="loading"
            />
          </el-col>
          <el-col :span="17">
            <elm-table
              :columns="columnsDetail"
              :data="tableDetailData"
              :highlight-current-row="false"
              :showPagination="false"
              max-height="500"
              class="dialogReceivableDetail-table-r"
              v-loading="loadingDetail"
              key="receivableMonth"
            />
          </el-col>
        </el-row>
        <div class="dialogReceivableDetail-foot">
          <div class="amount">
            合计：<span>{{ totalAmount }}</span
            >元
          </div>
          <div>
            <el-button @click="openDialog('transfer')" :disabled="!totalAmount > 0">转预收账户</el-button>
            <el-button type="primary" @click="openDialog('refund')" :disabled="!totalAmount > 0">退余额</el-button>
          </div>
        </div>
      </div>
    </el-dialog>

    <el-dialog
      @close="handleClick('cancel')"
      :title="dialogTitle"
      lock-scroll
      class="normal-dialog"
      :visible="dialogVisibleRefund"
      v-if="dialogVisibleRefund"
      width="440px"
    >
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfoList"
        @handleEvent="handleEvent"
        label-width="100px"
      />
      <span slot="footer">
        <el-button type="primary" @click="handleClick('save')">确定</el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { Loading } from 'element-ui';
  import { useProject } from '@/hooks/event/useProject';
  import { fetch } from '../service/interactors';
  import { deepClone } from '@/utils/util';
  import { FIELD_LIST_REFUND } from '../constant/fields';

  const dialogFormData = {
    accountId: '',
    balance: '',
    toAccountId: '',
    transferAmount: undefined,
    withdrawAmount: undefined,
    remark: '',
  };

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        currentRow: null,
        columns: [
          {
            label: '余额账户',
            prop: 'accountName',
            minWidth: '90',
            showOverflowTooltip: true,
          },
          {
            label: '余额',
            prop: 'balance',
            showOverflowTooltip: true,
          },
        ],
        columnsDetail: [
          {
            label: '业务时间',
            prop: 'businessTime',
            showOverflowTooltip: true,
            minWidth: '100',
          },
          {
            label: '业务编号',
            prop: 'serialNo',
            minWidth: '100',
            showOverflowTooltip: true,
          },
          {
            label: '发生金额',
            prop: 'amount',
            showOverflowTooltip: true,
            render: (h, { row }) => (
              // 始终保持为正数
              <span>{`${row.amount}`.replace('-', '')}</span>
              // <span>{row.advanceType === 'ADVANCE_DEDUCT' && row.amount > 0 ? `-${row.amount}` : row.amount}</span>
            ),
          },
          {
            label: '收费项',
            prop: 'productName',
            showOverflowTooltip: true,
          },
          {
            label: '预收类型',
            prop: 'advanceTypeText',
            showOverflowTooltip: true,
          },
        ],
        tableData: [],
        tableDetailData: [],
        loading: false,
        loadingDetail: false,
        totalAmount: 0,
        detailData: {},

        // 转预收账户/退余额弹窗
        dialogVisibleRefund: false,
        currentDialogType: '',
        listTypeInfoList: {
          accountIdList: [],
          toAccountIdList: [],
        },
        formData: {
          ref: null,
          data: deepClone(dialogFormData),
          fieldList: [],
          rules: {
            transferAmount: [
              {
                validator: (_, value, callback) => {
                  if (value > this.formData.data.balance) {
                    return callback(new Error('转账金额不能超过当前账户余额'));
                  }
                  callback();
                },
                trigger: 'blur',
              },
            ],
            withdrawAmount: [
              {
                validator: (_, value, callback) => {
                  if (value > this.formData.data.balance) {
                    return callback(new Error('退款金额不能超过当前账户余额'));
                  }
                  callback();
                },
                trigger: 'blur',
              },
            ],
          },
        },
      };
    },
    computed: {
      dialogTitle() {
        return this.currentDialogType === 'transfer' ? '转预收账户' : '预收退款';
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
        ...useProject(),
      };
      await this.getTableList();
      this.listTypeInfoList.accountIdList = this.tableData;
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      async getTableList() {
        this.loading = true;
        const res = await fetch(this.form, 'advanceDetails');
        this.detailData = res;
        this.tableData = res?.advanceAccounts || [];
        this.totalAmount = Number(
          this.tableData.reduce((pre, cur) => {
            return pre.plus(cur.balance || 0);
          }, this.Big(0))
        );
        this.loading = false;
        // 显示默认收费项
        this.$nextTick(() => {
          this.$refs.singleTable.setCurrentRow(
            this.currentRow ? this.tableData.find((i) => i.accountId === this.currentRow.accountId) : this.tableData[0]
          );
        });
      },
      async advanceDetailsHistory(val) {
        if (val) {
          this.loadingDetail = true;
          this.currentRow = val;
          this.tableDetailData = await fetch(
            {
              ...val,
              ...this.form,
            },
            'advanceDetailsHistory'
          );
          this.loadingDetail = false;
        }
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                const loading = Loading.service({
                  lock: true,
                  text: '操作中，请稍等',
                  background: 'rgba(0, 0, 0, 0)',
                  fullscreen: true,
                });
                try {
                  switch (this.currentDialogType) {
                    case 'transfer':
                      await fetch(this.formData.data, 'transfer');
                      break;
                    case 'refund':
                      this.withdraw();
                      break;
                    default:
                      break;
                  }
                  setTimeout(async () => {
                    loading.close();
                    this.$message.success('操作成功');
                    await Promise.all([this.getTableList(), this.getTableData()]);
                    this.handleClick('cancel');
                  }, 1000);
                } catch (error) {
                  loading.close();
                  console.log(error);
                }
              }
            });
            break;
          case 'cancel':
            this.dialogVisibleRefund = false;
            this.$nextTick(() => {
              this.formData.data = deepClone(dialogFormData);
            });
            break;
          default:
            break;
        }
      },
      async withdraw() {
        const { chargeObjectId, chargeObjectType, customerId, customerType, projectId } = this.detailData;
        await fetch(
          {
            chargeObjectId,
            chargeObjectType,
            customerId,
            customerType,
            projectId,
            remark: this.formData.data.remark,
            details: [this.formData.data],
          },
          'withdraw'
        );
      },
      handleEvent(ev, val) {
        switch (ev) {
          case 'accountId':
            this.formData.data.balance = this.tableData.find((i) => i.accountId === val).balance;
            this.listTypeInfoList.toAccountIdList = this.listTypeInfoList.accountIdList.filter((i) => i.accountId !== val);
            if (this.formData.data.toAccountId === val) {
              this.formData.data.toAccountId = '';
            }
            this.currentDialogType === 'transfer' &&
              this.formData.data.transferAmount &&
              this.formData.ref.validateField('transferAmount');
            this.currentDialogType === 'refund' &&
              this.formData.data.withdrawAmount &&
              this.formData.ref.validateField('withdrawAmount');
            break;
          default:
            break;
        }
      },
      openDialog(type) {
        this.currentDialogType = type;
        this.dialogVisibleRefund = true;
        this.$set(this.formData, 'fieldList', [...FIELD_LIST_REFUND.commonFieldList, ...FIELD_LIST_REFUND[`${type}FieldList`]]);
        this.formData.data.accountId = this.currentRow.accountId;
        this.formData.data.balance = this.currentRow.balance;
        this.listTypeInfoList.toAccountIdList = this.listTypeInfoList.accountIdList.filter(
          (i) => i.accountId !== this.currentRow.accountId
        );
      },
    },
  };
</script>

<style lang="scss" scoped>
  .dialogReceivableDetail {
    &-table {
      background: #f9f9f9;
      border: 1px solid #dddddd;
      &-r {
        padding: 10px;
      }
      &-l {
        .el-table::before {
          height: 0px;
        }
        .el-table--border {
          border: 0px;
        }
      }
    }
    &-foot {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border: 1px solid #dddddd;
      border-top: 0px solid #dddddd;
      padding: 15px 10px;
    }
  }
</style>
