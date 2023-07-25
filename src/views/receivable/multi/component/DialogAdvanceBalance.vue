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
        <div class="project mb-25">{{ form.projectName }}-{{ form.contractName || form.contractNo }}</div>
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
            <el-button @click="openDialog('transfer')" :disabled="!totalAmount > 0" v-permission="'TRANFER_ACCOUNT'"
              >转其他收费项</el-button
            >
            <el-button type="primary" @click="openDialog('withdraw')" :disabled="!totalAmount > 0" v-permission="'REFUND_ADVANCE'"
              >退余额</el-button
            >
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
      :width="dialogWidth"
      top="40px"
    >
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfoList"
        @handleEvent="handleEvent"
        label-width="110px"
      >
        <template v-slot:form-accountIdMulti>
          <el-select
            v-model="formData.data.accountIdMulti"
            placeholder="请选择收费项"
            multiple
            filterable
            clearable
            collapse-tags
            value-key="accountId"
          >
            <el-option
              v-for="item in listTypeInfoList.accountIdList"
              :value="item"
              :label="item.accountName"
              :key="item.accountId"
            />
          </el-select>
          <elm-table
            style="margin-top: 20px"
            border
            :columns="accountIdMultiColumns"
            :data="formData.data.accountIdMulti"
            max-height="336"
          />
        </template>
      </elm-form>
      <span slot="footer">
        <el-button type="primary" @click="handleClick('save')">确定</el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>

    <dialog-pay-confirm
      v-model="dialogPayShow"
      v-if="dialogPayShow"
      :form.sync="form"
      @pay="handleSave(withdraw)"
      dTitle="退款确认"
      :isPayType="false"
      payTip="确认退款以下金额吗？"
      :fields="fields"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { Loading } from 'element-ui';
  import { useDictionary } from '@/hooks/data/useDictsData';
  import { useProject } from '@/hooks/event/useProject';
  import { fetch } from '../service/interactors';
  import { deepClone, formatTime } from '@/utils/util';
  import { FIELD_LIST_REFUND } from '../constant/fields';
  import DialogPayConfirm from '@/components/DialogPayConfirm/index.vue';

  const dialogFormData = {
    accountId: '',
    balance: '',
    toAccountId: '',
    transferAmount: undefined,
    withdrawAmount: undefined,
    remark: '',
    refundWay: '',
  };

  export default {
    name: 'DialogForm',
    components: {
      DialogPayConfirm,
    },
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogPayShow: false,
        fields: [],
        dialogVisible: true,
        currentRow: null,
        columns: [
          {
            label: '收费项',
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
            label: '财务编号',
            prop: 'serialNo',
            minWidth: '100',
            showOverflowTooltip: true,
          },
          {
            label: '发生金额',
            prop: 'amount',
            showOverflowTooltip: true,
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
          {
            label: '备注',
            prop: 'description',
            showOverflowTooltip: true,
          },
        ],
        tableData: [],
        tableDetailData: [],
        loading: false,
        loadingDetail: false,
        totalAmount: 0,
        detailData: {},

        // 转其他收费项/退余额弹窗
        dialogVisibleRefund: false,
        currentDialogType: '',
        listTypeInfoList: {
          accountIdList: [],
          toAccountIdList: [],
          refundWayList: {},
        },
        formData: {
          ref: null,
          data: deepClone(dialogFormData),
          fieldList: [],
          rules: (() => {
            const rules = {};
            const obj = { transfer: '转账', withdraw: '退款' };
            Object.keys(obj).forEach((item) => {
              rules[`${item}Amount`] = [
                {
                  validator: (_, value, callback) => {
                    if (value > this.formData.data.balance) {
                      return callback(new Error(`${obj[item]}金额不能超过当前账户余额`));
                    }
                    callback();
                  },
                  trigger: 'blur',
                },
              ];
            });
            return rules;
          })(),
        },

        // 退余额弹窗
        accountIdMultiColumns: [
          {
            label: '收费项',
            prop: 'accountName',
            minWidth: '90',
            showOverflowTooltip: true,
          },
          {
            label: '账户余额',
            prop: 'balance',
            showOverflowTooltip: true,
          },
          {
            label: '退款金额',
            prop: 'withdrawAmount',
            showOverflowTooltip: true,
            render: (h, { $index, row, column }) => (
              <el-form-item
                prop={`accountIdMulti.${$index}.${column.property}`}
                rules={[{ required: true, trigger: 'blur', message: `${column.label}不能为空` }]}
              >
                <el-input-number
                  v-model={row[column.property]}
                  controls={false}
                  clearable={true}
                  precision={2}
                  style={{ width: '100%' }}
                  max={Number(row.balance)}
                  min={0}
                />
              </el-form-item>
            ),
            renderHeader: (h, { column }) => (
              <div>
                <span style="color: red">* </span>
                <span>{column.label}</span>
              </div>
            ),
          },
        ],
      };
    },
    computed: {
      dialogTitle() {
        const obj = {
          transfer: '转其他收费项',
          withdraw: '预收退款',
        };
        return obj[this.currentDialogType];
      },
      dialogWidth() {
        const obj = {
          transfer: '420px',
          withdraw: '600px',
        };
        return obj[this.currentDialogType];
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
        ...useProject(),
      };
      await this.getTableList();
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      async getTableList() {
        this.loading = true;
        const res = await fetch(this.form, 'advanceContractDetails');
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
        this.listTypeInfoList.accountIdList = this.tableData.filter((i) => Number(i.balance));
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
      async handleSave(func) {
        const loading = Loading.service({
          lock: true,
          text: '操作中，请稍等',
          background: 'rgba(0, 0, 0, 0)',
          fullscreen: true,
        });
        try {
          await func();
          setTimeout(async () => {
            await Promise.all([this.getTableList(), this.getTableData()]);
            this.$message.success('操作成功');
            loading.close();
            this.handleClick('cancel');
          }, 3000);
        } catch (error) {
          loading.close();
          console.log(error);
        }
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                switch (this.currentDialogType) {
                  case 'transfer':
                    const { accountId, remark } = this.formData.data;

                    this.handleSave(() =>
                      fetch(
                        {
                          accountId,
                          remark,
                          transferToDetails: [this.formData.data],
                        },
                        'transfer'
                      )
                    );
                    break;
                  case 'withdraw':
                    this.fields = [
                      {
                        label: '退款日期',
                        value: formatTime(new Date(), '{y}-{m}-{d}'),
                      },
                      {
                        label: '客户名称',
                        value: this.form.customerName,
                      },
                      {
                        label: '计费对象',
                        value: this.form.chargeObjectName,
                      },
                      {
                        label: '预收款',
                        value: this.formData.data.accountIdMulti
                          .reduce((pv, cv) => pv.plus(cv.withdrawAmount), this.Big(0))
                          .toNumber()
                          .toFixed(2),
                        render: `<span class="pay-detail-num">${this.formData.data.accountIdMulti
                          .reduce((pv, cv) => pv.plus(cv.withdrawAmount), this.Big(0))
                          .toNumber()
                          .toFixed(2)}</span><span> 元</span>`,
                      },
                    ];
                    this.dialogPayShow = true;
                    break;
                  default:
                    break;
                }
              }
            });
            break;
          case 'cancel':
            this.dialogPayShow = false;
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
        const { contractNo, projectId } = this.detailData;
        await fetch(
          {
            contractNo,
            projectId,
            remark: this.formData.data.remark,
            details: this.formData.data.accountIdMulti,
            refundWay: this.formData.data.refundWay,
          },
          'withdraw'
        );
      },
      handleEvent(ev, val) {
        switch (ev) {
          case 'accountId':
            this.formData.data.balance = this.tableData.find((i) => i.accountId === val).balance;
            this.listTypeInfoList.toAccountIdList = this.tableData.filter((i) => i.accountId !== val);
            if (this.formData.data.toAccountId === val) this.formData.data.toAccountId = '';
            this.formData.data[`${this.currentDialogType}Amount`] &&
              this.formData.ref.validateField(`${this.currentDialogType}Amount`);
            break;
          default:
            break;
        }
      },
      async openDialog(type) {
        this.currentDialogType = type;
        this.dialogVisibleRefund = true;
        this.$set(this.formData, 'fieldList', FIELD_LIST_REFUND[`${type}FieldList`]);
        const currentObj = this.listTypeInfoList.accountIdList.find((i) => i.accountId === this.currentRow.accountId);
        this.formData.data.accountId = currentObj ? this.currentRow.accountId : this.listTypeInfoList.accountIdList[0].accountId;
        this.formData.data.balance = currentObj ? this.currentRow.balance : this.listTypeInfoList.accountIdList[0].balance;
        this.listTypeInfoList.toAccountIdList = this.tableData.filter((i) => i.accountId !== this.formData.data.accountId);

        if (type === 'withdraw') {
          // this.listTypeInfoList.refundWayList = await useDictionary('RFDWY', ['DEDUCT']);
          const isLocalhost = import.meta.env.VITE_MODE_API_KEY === 'localhost';
          const btnArr = this.$store.state.menu?.buttonData?.[this.$router.currentRoute.path]?.button || [];
          const channelList = await useDictionary('RFDWY', ['DEDUCT']);
          if (isLocalhost) {
            this.listTypeInfoList.refundWayList = channelList;
          } else {
            Object.keys(channelList)?.forEach((key) => {
              if (btnArr?.includes(key)) {
                this.$set(this.listTypeInfoList.refundWayList, key, channelList[key]);
              }
            });
          }
        }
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
