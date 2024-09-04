<template>
  <div>
    <el-dialog
      @close="$emit('input', false)"
      title="预收余额"
      lock-scroll
      class="normal-dialog dialogReceivableDetail"
      :visible.sync="dialogVisible"
      width="1400px"
      top="30px"
    >
      <div>
        <div class="project mb-25">{{ form.projectName }}-{{ form.chargeObjectName }}-{{ form.customerName }}</div>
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
            <el-button
              @click="openDialog('transferOtherRoom')"
              :disabled="!detailData.ownerId || !totalAmount > 0 || listTypeInfoList.chargeObjList.length === 0"
              v-permission="'TRANFER_OTHER_ROOM'"
              >转其他房间</el-button
            >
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
        v-loading="isLoading"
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
              :disabled="
                formData.data.accountIdMulti &&
                formData.data.accountIdMulti[0] &&
                formData.data.accountIdMulti[0].chargeObjectType !== item.chargeObjectType
              "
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
        <template v-slot:form-chargeObj>
          <el-select
            :value="formData.data.chargeObj"
            @change="chargeObjChange"
            placeholder="请选择计费对象"
            filterable
            clearable
            collapse-tags
            value-key="id"
          >
            <el-option v-for="item in listTypeInfoList.chargeObjList" :value="item" :label="item.fullName" :key="item.id" />
          </el-select>
          <elm-table
            style="margin-top: 20px"
            border
            :columns="chargeObjColumns"
            :data="formData.data.chargeObjTableData"
            max-height="336"
            :span-method="
              ({ row, column, rowIndex, columnIndex }) => {
                if (columnIndex === 0 || columnIndex === 1) {
                  return [row.rowSpan, row.rowSpan ? 1 : 0];
                }
              }
            "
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
  import Api from '../service/api';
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
    chargeObj: [],
    chargeObjTableData: [],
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
            label: '应收月份',
            prop: 'receivableMonthStr',
            showOverflowTooltip: true,
            width: '90',
          },
          {
            label: '业务时间',
            prop: 'businessTime',
            showOverflowTooltip: true,
            minWidth: '110',
          },
          {
            label: '财务编号',
            prop: 'serialNo',
            minWidth: '140',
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

        // 转其他收费项/退余额弹窗/转其他房间
        dialogVisibleRefund: false,
        currentDialogType: '',
        listTypeInfoList: {
          accountIdList: [],
          toAccountIdList: [],
          refundWayList: {},
          chargeObjList: [],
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

        // 转其他房间
        isLoading: false,
        chargeObjTableData: [],
        chargeObjColumns: [
          {
            label: '计费对象',
            prop: 'chargeObjectName',
            showOverflowTooltip: true,
          },
          {
            label: '业主姓名',
            prop: 'customerName',
            showOverflowTooltip: true,
          },
          {
            label: '收费项',
            prop: 'accountName',
            showOverflowTooltip: true,
          },
          {
            label: '欠费金额',
            prop: 'arrears',
            showOverflowTooltip: true,
          },
          {
            label: '转入金额',
            prop: 'transferAmount',
            showOverflowTooltip: true,
            render: (h, { $index, row, column }) => (
              <el-form-item prop={`chargeObjTableData.${$index}.${column.property}`}>
                <el-input-number
                  v-model={row[column.property]}
                  controls={false}
                  clearable={true}
                  precision={2}
                  style={{ width: '100%' }}
                  max={this.Big(Number(this.formData.data.balance))
                    .plus(Number(row[column.property] || 0))
                    .minus(
                      this.formData.data.chargeObjTableData
                        .reduce((pv, cv) => pv.plus(cv.transferAmount || 0), this.Big(0))
                        .toNumber()
                    )
                    .toNumber()}
                  min={0}
                />
              </el-form-item>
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
          transferOtherRoom: '转其他房间',
        };
        return obj[this.currentDialogType];
      },
      dialogWidth() {
        const obj = {
          transfer: '420px',
          withdraw: '600px',
          transferOtherRoom: '1000px',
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
      const { data: chargeObjList } = await Api.coreApi(
        {
          id: this.updateRow.customerId,
          type: this.updateRow.customerType,
          mobile: this.updateRow.customerMobile,
          projectId: this.detailData.projectId,
        },
        'listbycustomernew'
      );
      this.listTypeInfoList.chargeObjList = chargeObjList.filter(
        (i) =>
          (`${i.sourceId}` !== `${this.updateRow.chargeObjectId}` || i.type !== this.updateRow.chargeObjectType) &&
          i.type !== 'EXCLUSIVELOT'
      );
      console.log(this.listTypeInfoList.chargeObjList);
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      async getTableList() {
        this.loading = true;
        const res = await fetch(this.form, 'advanceDetailsList');
        // 房间下，可能含有专有产权车位，所以预收账户返回的是个列表
        this.detailData = res[0] ?? {};
        this.tableData = (res ?? []).reduce((r, item) => {
          return r.concat(
            (item?.advanceAccounts || []).map((i) => ({
              ...i,
              chargeObjectId: item.chargeObjectId,
              chargeObjectType: item.chargeObjectType,
              projectId: item.projectId,
            }))
          );
        }, []);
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
        this.listTypeInfoList.accountIdList = this.tableData.filter(
          (i) => Number(i.balance) && i.chargeObjectType !== 'EXCLUSIVELOT'
        );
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
                    const { accountId, remark, receiptRemark } = this.formData.data;
                    this.handleSave(() =>
                      fetch(
                        {
                          accountId,
                          remark,
                          receiptRemark,
                          transferToDetails: [this.formData.data],
                        },
                        'transfer'
                      )
                    );
                    break;
                  case 'transferOtherRoom':
                    const arr = this.formData.data.chargeObjTableData.filter((item) => item.transferAmount);
                    if (arr.length === 0) {
                      this.$message.error('请输入至少一个转入金额');
                      return;
                    }
                    this.handleSave(() =>
                      fetch(
                        {
                          accountId: this.formData.data.accountId,
                          transferToDetails: arr.map((i) => ({
                            toAccountId: i.accountId,
                            transferAmount: i.transferAmount,
                          })),
                        },
                        'transferOtherRoom'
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
        const { chargeObjectId, chargeObjectType, projectId } = this.formData.data.accountIdMulti?.[0] ?? this.detailData;
        const { customerId, customerType } = this.updateRow;
        await fetch(
          {
            chargeObjectId,
            chargeObjectType,
            customerId,
            customerType,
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
            this.listTypeInfoList.toAccountIdList = this.tableData.filter(
              (i) => i.accountId !== val && i.chargeObjectType !== 'EXCLUSIVELOT'
            );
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
        this.listTypeInfoList.toAccountIdList = this.tableData.filter(
          (i) => i.accountId !== this.formData.data.accountId && i.chargeObjectType !== 'EXCLUSIVELOT'
        );
        if (type === 'withdraw') {
          this.listTypeInfoList.refundWayList = await useDictionary('RFDWY', ['DEDUCT'], { isAuth: true });
        }
        if (type === 'transferOtherRoom') {
          this.isLoading = true;
          this.listTypeInfoList.chargeObjList = await Promise.all(
            this.listTypeInfoList.chargeObjList.map(async (i) => {
              const res = await fetch(
                {
                  chargeObjectId: `${i.sourceId}`,
                  chargeObjectType: i.type,
                  projectId: i.projectId,
                  customerName: i.customerName, // 客户名称
                  customerId: i.customerId,
                  customerType: i.customerType,
                },
                'advanceDetails'
              );
              const newData = deepClone(res || {});
              delete newData.advanceAccounts;
              return {
                ...i,
                products:
                  res?.advanceAccounts.map((item, index) => ({
                    ...newData,
                    ...item,
                    rowSpan: index === 0 ? res.advanceAccounts.length : 0,
                  })) || [],
              };
            })
          );
          this.isLoading = false;
        }
      },
      chargeObjChange(currentItem) {
        // 单选
        this.formData.data.chargeObjTableData = [];
        // 扩展兼容单选或者多选的情况
        const items = Array.isArray(currentItem) ? currentItem : currentItem ? [currentItem] : [];
        const { chargeObj } = this.formData.data;
        const currentChargeObj = Array.isArray(chargeObj) ? chargeObj : chargeObj ? [chargeObj] : [];
        const ADDARR = items.filter(
          (item) => !currentChargeObj.find((it) => item.sourceId === it.sourceId && item.type === it.type)
        );
        const DELARR = currentChargeObj.filter(
          (item) => !items.find((it) => item.sourceId === it.sourceId && item.type === it.type)
        );

        // 添加
        if (ADDARR.length > 0) {
          ADDARR.forEach((it) => {
            it.products.forEach((i) => {
              this.formData.data.chargeObjTableData.push(i);
            });
          });
        }
        // 删除
        else if (DELARR.length > 0) {
          currentChargeObj.forEach((item) => {
            if (DELARR.find((i) => item.sourceId === i.sourceId && item.type === i.type)) {
              item.products = item.products.map((it) => ({
                ...it,
                transferAmount: undefined,
              }));
            }
          });
          this.formData.data.chargeObjTableData = this.formData.data.chargeObjTableData.filter(
            (item) => !DELARR.find((it) => `${item.chargeObjectId}` === `${it.sourceId}` && item.chargeObjectType === it.type)
          );
        }
        this.formData.data.chargeObj = currentItem;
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
