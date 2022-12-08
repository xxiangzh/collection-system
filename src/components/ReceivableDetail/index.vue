<template>
  <div>
    <el-dialog
      destroy-on-close
      @close="closeDialog"
      title="未收合计"
      lock-scroll
      class="normal-dialog dialogReceivableDetail"
      :visible="dialogData.show"
      width="95%"
      top="30px"
    >
      <div v-loading="loading">
        <div class="project mb-15 flex-between">
          <div>{{ dialogData.data.projectName }}-{{ dialogData.data.chargeObjectName || dialogData.data.contractName }}</div>
        </div>
        <elm-form
          :ref-obj.sync="formData.ref"
          :data="formData.data"
          :field-list="formData.fieldList"
          :rules="formData.rules"
          :list-type-info="listTypeInfo"
          :btnList="formData.btnList"
          inline
          label-position="left"
          label-width="auto"
          @handleClick="handleSearch"
        />
        <collect-table
          ref="collectTableRef"
          :tableData="tableData"
          :columns="tableColumns"
          :loading="loading"
          :configRules="configRules"
          @checkedAmount="
            (val) => {
              amountTotalPending = val;
              inputTotal = val;
            }
          "
          @handleCheckedRow="(row) => (multipleTable = row)"
          v-bind="$attrs"
          v-on="$listeners"
          @action="handleClick"
        />
        <div class="dialogReceivableDetail-foot">
          <div>
            <div>
              <el-radio-group v-model="payRange" @change="handlePayRange">
                <el-radio label="ALL">全部</el-radio>
                <el-radio
                  label="BASE"
                  :disabled="
                    (configRules && configRules.penalRule === 'MUST') || disabledRange === 'Basic' || disabledRange === 'Both'
                  "
                  >全部基本费</el-radio
                >
                <el-radio
                  label="PENAL"
                  :disabled="
                    (configRules && configRules.productRule === 'ALL') || disabledRange === 'Penalty' || disabledRange === 'Both'
                  "
                  >全部违约金</el-radio
                >
                <el-radio label="CUSTOM">自定义</el-radio>
              </el-radio-group>
            </div>
            <div class="amount mt-10">
              <ul class="dialogReceivableDetail-amount">
                <li>
                  合计：
                  <el-input-number
                    v-if="payRange === 'CUSTOM'"
                    :controls="false"
                    v-inputLimit="{ limit: 2, type: '+', min: 0 }"
                    v-model="inputTotal"
                    size="mini"
                    class="append_unit"
                    data-unit="元"
                  />
                  <template v-else>
                    <span>{{ amountTotalPending }}</span>
                    元
                  </template>
                </li>
              </ul>
            </div>
          </div>
          <div>
            <el-button type="primary" @click="handlePay" :disabled="inputTotal <= 0 || amountTotalPending <= 0">收费</el-button>
          </div>
        </div>
      </div>
    </el-dialog>

    <!-- 调整和减免 -->
    <DialogAdjustReduce
      :dialogData="dialogAdjustReduceData"
      v-if="dialogAdjustReduceData.show"
      v-model="dialogAdjustReduceData.show"
      @adjustAfter="refreshDialog"
    />

    <!-- 缴费 -->
    <DialogPayType
      :dialogData="dialogPayData"
      v-if="dialogPayData.show"
      v-model="dialogPayData.show"
      @payAfter="handleTableDataSelf"
      @codePayAfter="
        () => {
          getTableList();
          getTableData();
        }
      "
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { deepClone } from '@/utils/util';
  import Api from './service/api';

  import CollectTable from '@/components/CollectTable/index.vue';
  import { columns } from '@/components/CollectTable/columns.jsx';
  import DialogAdjustReduce from './component/DialogAdjustReduce.vue';
  import DialogPayType from './component/DialogPayType.vue';

  export default {
    name: 'DialogForm',
    props: {
      dialogData: {
        type: Object,
        default: () => {
          return {};
        },
      },
      listTypeInfo: {
        type: Object,
        default: () => {
          return {};
        },
      },
    },
    components: {
      CollectTable,
      DialogAdjustReduce,
      DialogPayType,
    },
    data() {
      return {
        loading: false,
        configRules: {
          monthRule: '',
          penalRule: '',
          productRule: '',
        },
        tableColumns: [],
        dData: {},
        formData: {
          ref: null,
          data: {
            productIdList: [],
            receivableMonthList: [],
          },
          rules: {},
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
          fieldList: [
            {
              label: '收费项',
              value: 'productIdList',
              type: 'select',
              list: 'productList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                multiple: true,
                'collapse-tags': true,
                clearable: true,
              },
            },
            {
              label: '应收月份',
              value: 'receivableMonthList',
              type: 'date',
              el: {
                type: 'monthrange',
                'value-format': 'yyyy-MM-dd',
                clearable: true,
              },
            },
            {
              type: 'button',
              className: 'form-item--btns',
            },
          ],
        },
        tableData: [],
        amountTotalPending: 0, // 待支付(总金额)
        inputTotal: 0, // 自定义输入
        accountPayRequestParam: null,
        multipleTable: [],
        basicCheckedList: [], // 基本费勾选的数据
        penalCheckedList: [], // 违约金勾选的数据
        payRange: '', // 支付范围

        // 调整和减免
        dialogAdjustReduceData: {
          show: false,
          type: '',
          title: '',
          data: {},
        },

        // 缴费
        dialogPayData: {
          show: false,
          data: {},
        },
      };
    },
    computed: {
      disabledRange() {
        let isNoBasic = true; // 全部没有基本费
        let isNoPenalty = true; // 全部没有违约金
        this.multipleTable.forEach((row) => {
          row.detailList.forEach((item) => {
            if (
              this.getFeeStatusStr(item.productPayingAmount, item.productPendingAmount, 'status') !== 'success' && // 基本费是否已付费完成不计入勾选范围
              Object.prototype.hasOwnProperty.call(item, 'isCheckBasic')
            ) {
              isNoBasic = false;
            }
            if (
              this.getFeeStatusStr(item.penalPayingAmount, item.penalAmount, 'status') !== 'success' && // 违约金是否已付费完成不计入勾选范围
              Object.prototype.hasOwnProperty.call(item, 'isCheckPenalty')
            ) {
              isNoPenalty = false;
              // item.isCheckPenalty ? (isNoPenalty = false) : (isAllPenalty = false);
            }
          });
        });
        if (isNoBasic && !isNoPenalty) {
          return 'Basic';
        } else if (!isNoBasic && isNoPenalty) {
          return 'Penalty';
        } else if (isNoBasic && isNoPenalty) {
          return 'Both';
        } else {
          return '';
        }
      },
    },
    watch: {
      'dialogData.show': {
        async handler(val) {
          if (val) {
            const btnArr = this.$store.state.menu?.buttonData?.[this.$router.currentRoute.path]?.button || [];
            if (!btnArr?.includes('CONTROLLED')) {
              this.tableColumns = columns;
              return;
            }
            const { data: configRules } = await Api.baseApi({ id: this.dialogData.data.projectId }, 'getConfigByProjectId');
            this.configRules = configRules;
            this.tableColumns = columns.map((i) => {
              let newItem = i;
              // 月份规则为 全选 时，禁用左边选择
              if (i.type === 'selection') {
                newItem =
                  this.configRules?.monthRule === 'ALL'
                    ? {
                        type: '',
                        width: 50,
                        render: () => {
                          return <el-checkbox checked disabled />;
                        },
                        renderHeader: () => {
                          return <el-checkbox checked disabled />;
                        },
                      }
                    : i;
              }
              return newItem;
            });
          } else {
            this.tableColumns = [];
          }
        },
      },
    },
    methods: {
      ...mapActions('table', ['getTableData']),

      // 获取列表
      async getTableList(params) {
        this.loading = true;
        this.amountTotalPending = 0;
        this.$refs.collectTableRef.initFlag = false;
        const { data } = await Api.baseApi(
          {
            ...this.dialogData.data,
            ...params,
            queryTypeEnum: 'TOTAL_PENDING',
            customerName: '',
          },
          this.dialogData.type
        );
        this.dData = { ...this.dialogData.data, ...data };

        this.accountPayRequestParam = deepClone(data.accountPayRequestParam);
        this.tableData = data.billDetails.map((i) => {
          const detailList = [];
          i.billItems.forEach((item) => {
            // 若当前基本费或者违约金已支付，则不勾选
            const basicIsPay = this.getStatusIsPay(item.productPayingAmount, item.productPendingAmount);
            const penaltyIsPay = this.getStatusIsPay(item.penalPayingAmount, item.penalAmount);
            detailList.push(
              {
                ...item,
                lineType: '基本费',
                isCheckBasic: !basicIsPay,
              },
              {
                ...item,
                lineType: '违约金',
                isCheckPenalty: !penaltyIsPay,
              }
            );
          });
          return {
            id: `${i.receivableMonth} + ${i.customerId} + ${i.customerType} + ${i.customerName}`,
            ...i,
            detailList,
          };
        });
        this.loading = false;
      },

      getFeeStatusStr(paying, pending, key) {
        let status = '';
        let text = '';
        if (this.Big(paying).toNumber()) {
          status = 'success';
          text = '支付中';
        } else if (!this.Big(paying).toNumber() && !this.Big(pending).toNumber()) {
          status = 'success';
          text = '已缴';
        } else {
          status = 'error';
          text = '待缴';
        }
        return key === 'text' ? text : status;
      },

      // 修改支付范围
      handlePayRange(val) {
        this.multipleTable.forEach((row) => {
          row.detailList.forEach((item) => {
            if (Object.prototype.hasOwnProperty.call(item, 'isCheckBasic')) {
              switch (val) {
                case 'ALL':
                case 'BASE':
                  item.isCheckBasic = true;
                  break;
                case 'PENAL':
                  item.isCheckBasic = false;
                  break;
                default:
                  break;
              }
            }
            if (Object.prototype.hasOwnProperty.call(item, 'isCheckPenalty')) {
              switch (val) {
                case 'ALL':
                case 'PENAL':
                  item.isCheckPenalty = this.getFeeStatusStr(item.penalPayingAmount, item.penalAmount, 'status') !== 'success';
                  break;
                case 'BASE':
                  item.isCheckPenalty = false;
                  break;
                default:
                  break;
              }
            }
          });
        });
        this.$refs.collectTableRef.countAmountChecked();
      },

      // 是否已缴
      getStatusIsPay(paying, pending) {
        let isPayed;
        if (this.Big(paying).toNumber()) {
          isPayed = true;
        } else if (!this.Big(paying).toNumber() && !this.Big(pending).toNumber()) {
          isPayed = true;
        } else {
          isPayed = false;
        }
        return isPayed;
      },

      // 筛选搜索
      async handleSearch() {
        const monthArray = this.formData.data.receivableMonthList;
        const monthList = this.formData.data.receivableMonthList?.length
          ? this.getYearAndMonth(monthArray[0], monthArray[1])
          : [];
        const receivableMonthList = monthList.map((item) => {
          return {
            receivableMonth: item,
          };
        });
        const params = {
          ...this.formData.data,
          receivableMonthList,
        };
        this.getTableList(params);
      },

      // 获取选择区间内的所有月份放入数据传参（后端要求）
      getYearAndMonth(start, end) {
        const result = [];
        const starts = start.split('-');
        const ends = end.split('-');
        let staYear = parseInt(starts[0], 10);
        let staMon = parseInt(starts[1], 10);
        const endYear = parseInt(ends[0], 10);
        const endMon = parseInt(ends[1], 10);
        while (staYear <= endYear) {
          if (staYear === endYear) {
            while (staMon <= endMon) {
              const str = `${staYear}-${staMon >= 10 ? staMon : `0${staMon}`}`;
              result.push(str);
              staMon++;
            }
            staYear++;
          } else {
            if (staMon > 12) {
              staMon = 1;
              staYear++;
            }
            const str = `${staYear}-${staMon >= 10 ? staMon : `0${staMon}`}`;
            result.push(str);
            staMon++;
          }
        }
        return result;
      },
      // 处理表单点击事件
      handleClick(evName, row) {
        switch (evName) {
          case 'adjust':
            this.dialogAdjustReduceData = {
              show: true,
              type: row.lineType,
              title: '调整金额',
              data: row,
            };
            break;
          case 'liquidated':
            this.dialogAdjustReduceData = {
              show: true,
              type: row.lineType,
              title: '违约金调整',
              data: {
                ...row,
                projectId: this.dialogData.data.projectId,
              },
            };
            break;
          case 'payRange': // 当手动勾选表格时，将勾选状态改为自定义
            this.payRange = row;
            break;
          default:
            break;
        }
      },
      // 点击确认或支付按钮时，处理数据，
      handleTableData() {
        const payOrders = [];
        const payPenals = [];
        this.basicCheckedList = [];
        this.penalCheckedList = [];
        // 整合数据
        this.tableData.forEach((el) => {
          el.detailList.forEach((item) => {
            if (item.isCheckBasic) {
              // PC 端传值
              payOrders.push(...item.unPayOrderList.map((i) => ({ ...i, productId: item.productId })));
              this.basicCheckedList.push({
                parentId: el.id,
                childId: item.productId,
              });
              delete item.productPaidAmount_after;
              delete item.productPendingAmount_after;
              item.productPaidAmount_after = this.Big(item.productPaidAmount).plus(item.productPendingAmount).toNumber();
              item.productPendingAmount_after = '0.00';
            }
            // 将勾选中的数据进行保存 便于刷新后重新勾选上
            item.isCheckPenalty &&
              this.penalCheckedList.push({
                parentId: el.id,
                childId: item.productId,
              });
            if (item.isCheckPenalty && !!Number(item.penalAmount)) {
              // PC 端传值
              payPenals.push({
                penalAmount: item.penalAmount,
                productId: item.productId,
                relationOrderId: item.relationOrderId,
              });
              delete item.penalPaidAmount_after;
              delete item.penalPendingAmount_after;
              item.penalPaidAmount_after = this.Big(item.penalPaidAmount).plus(item.penalAmount).toNumber();
              item.penalPendingAmount_after = '0.00';
            }
          });
        });
        // 因为有勾选操作，所以需要将payOrders和payPenals 放入accountPayRequestParam方便移动端调用
        this.accountPayRequestParam.payRequestParam.payOrders = payOrders;
        this.accountPayRequestParam.payRequestParam.payPenals = payPenals;

        return { payOrders, payPenals };
      },
      // 点击支付,并开启弹窗
      handlePay() {
        const { payOrders, payPenals } = this.handleTableData();
        this.dialogPayData = {
          show: true,
          data: {
            amountTotalPending: this.amountTotalPending,
            inputTotal: this.inputTotal,
            ...this.dData,
            accountPayRequestParam: this.accountPayRequestParam,
            payRange: this.payRange,
            payOrders,
            payPenals,
            multipleTable: this.multipleTable,
          },
        };
      },

      // 请求之后刷新弹窗
      async refreshDialog() {
        await this.getTableList();
        this.getTableData();
      },

      // 当支付成功后，前端手动更新表格数据
      handleTableDataSelf() {
        this.tableData.forEach((el) => {
          el.totalPaidAmount = 0;
          el.totalPendingAmount = 0;
          el.detailList.forEach((ev) => {
            if (ev.lineType === '基本费') {
              ev.productPaidAmount = ev.productPaidAmount_after ?? ev.productPaidAmount;
              ev.productPendingAmount = ev.productPendingAmount_after ?? ev.productPendingAmount;
              ev.productPayingAmount = 0; // for 支付成功后禁用全部基本费按钮
              ev.isCheckBasic = false;
              el.totalPaidAmount = `${this.Big(ev.productPaidAmount).plus(el.totalPaidAmount).toNumber()}`;
              el.totalPendingAmount = `${this.Big(ev.productPendingAmount).plus(el.totalPendingAmount).toNumber()}`;
            } else if (ev.lineType === '违约金') {
              ev.penalPaidAmount = ev.penalPaidAmount_after ?? ev.penalPaidAmount;
              ev.penalAmount = ev.penalPendingAmount_after ?? ev.penalAmount;
              ev.productPayingAmount = 0; // for 支付成功后禁用全部违约金按钮
              ev.isCheckPenalty = false;
              el.totalPaidAmount = `${this.Big(ev.penalPaidAmount).plus(el.totalPaidAmount).toNumber()}`;
              el.totalPendingAmount = `${this.Big(ev.penalAmount).plus(el.totalPendingAmount).toNumber()}`;
            }
          });
          el.billItems = el.detailList;
        });
        this.amountTotalPending = 0;
        setTimeout(() => {
          // 后端要求这里加一秒后再刷新page
          this.getTableData();
        }, 1000);
      },

      // 关闭弹窗
      closeDialog() {
        this.formData.ref.resetFields();
        this.$set(this.dialogData, 'show', false);
        this.payRange = '';
      },
    },
  };
</script>

<style lang="scss" scoped>
  .dialogReceivableDetail {
    .project {
      font-size: 16px;
      font-weight: bolder;
      color: #1b355a;
    }
    &-foot {
      display: flex;
      justify-content: space-between;
      border: 1px solid #dddddd;
      border-top: 0px solid #dddddd;
      padding: 15px 10px;
    }
    .amount {
      color: #1b355a;
      span {
        color: #f55023;
        font-weight: bolder;
      }
    }
  }
</style>
