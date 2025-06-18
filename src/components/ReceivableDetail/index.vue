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
      <template slot="title">
        <span class="el-dialog__title">未收合计</span>
        <el-tooltip class="item" effect="light" placement="top">
          <div slot="content" style="max-width: 412px; color: #333; line-height: 20px; font-size: 13px">
            1、若收费项无欠费，且收费项“无欠费收费项是否展示”配置为“否”，则收费项账单明细不展示。<br />
            2、若收费项无欠费，且收费项关联信息状态为“已失效”，则收费项账单明细不展示；<br />
            3、若某月份所有收费项明细均不展示，则该月应收信息不展示。
          </div>
          <i class="el-icon-question ml-10" style="color: #999999; font-size: 18px"></i>
        </el-tooltip>
      </template>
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
              checkedAmount(val);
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
                    @blur="() => Big(inputTotal).lt(amountTotalPending) && (deductResult = {})"
                  />
                  <template v-else>
                    <span>{{ amountTotalPending }}</span>
                    元
                  </template>
                  <template v-if="deductResult.deductAmount">
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;本月违约金减免：
                    <span>{{ deductResult.deductAmount }}</span>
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
    <DialogPayType :dialogData="dialogPayData" v-if="dialogPayData.show" v-model="dialogPayData.show" @payAfter="refreshDialog" />

    <!-- 明细 -->
    <DialogBillDetail :dialogData="dialogBillDetailData" v-if="dialogBillDetailData.show" v-model="dialogBillDetailData.show" />
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import Api from './service/api';
  import { isEmpty, deepClone, formatTime, debounce } from '@/utils/util.js';

  import CollectTable from '@/components/CollectTable/index.vue';
  import { columns } from '@/components/CollectTable/columns.jsx';
  import DialogAdjustReduce from './component/DialogAdjustReduce.vue';
  import DialogPayType from './component/DialogPayType.vue';
  import DialogBillDetail from './component/DialogBillDetail.vue';

  const businessCodeList = {
    basicDetail: 100101,
    multiDetail: 100201,
  };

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
      detailType: {
        type: String,
        default: 'BASIC',
      },
    },
    components: {
      CollectTable,
      DialogAdjustReduce,
      DialogPayType,
      DialogBillDetail,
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
                disabled: false,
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

        dialogBillDetailData: {
          show: false,
          data: {},
        },

        // 减免计算结果
        deductResult: {},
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
            const [{ data: configRules }, { data: panelConfig }] = await Promise.all([
              Api.baseApi({ id: this.dialogData.data.projectId }, 'getConfigByProjectId'),
              Api.baseApi({ projectId: this.dialogData.data.projectId }, 'getPenalConfigByProjectId'),
            ]);
            this.configRules = configRules;
            this.panelConfig = panelConfig;
            this.$findItem(this.formData.fieldList, 'productIdList').el.disabled = !!(
              configRules && configRules.productRule === 'ALL'
            );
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
        this.inputTotal = 0;
        this.deductResult = {};
        this.$refs.collectTableRef.initFlag = false;
        const obj = {
          ...this.dialogData.data,
          ...params,
          nonCodeFlag: true,
          // businessCode: businessCodeList[this.dialogData.type],
          showSettled: true,
          masterOwnerId: undefined, // 1001374 不要传 masterOwnerId
        };
        const { data } = await Api.baseApi(obj, this.dialogData.type);
        this.dData = { ...this.dialogData.data, ...data };

        this.tableData = data.billDetails.map((i) => {
          const detailList = [];
          i.billItems.forEach((item) => {
            // 若当前基本费或者违约金已支付，则不勾选
            const basicIsPay = this.getStatusIsPay(item.productPayingAmount, item.productPendingAmount);
            const penaltyIsPay = this.getStatusIsPay(item.penalPayingAmount, item.penalAmount);
            detailList.push(
              {
                ...i,
                ...item,
                lineType: '基本费',
                isCheckBasic: !basicIsPay,
                receivableMonth: i.receivableMonth,
              },
              {
                ...i,
                ...item,
                lineType: '违约金',
                isCheckPenalty: !penaltyIsPay,
                receivableMonth: i.receivableMonth,
              }
            );
          });
          return {
            id: `${i.receivableMonth} + ${i.customerId} + ${i.customerType} + ${i.customerName}`,
            ...i,
            detailList,
          };
        });
        if (isEmpty(params)) {
          this.allTableData = deepClone(this.tableData);
        }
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
              data: {
                isFromContract: this.dialogData.type === 'multiDetail',
                ...this.dData,
                ...row,
              },
            };
            break;
          case 'liquidated':
            this.dialogAdjustReduceData = {
              show: true,
              type: row.lineType,
              title: '违约金调整',
              data: {
                isFromContract: this.dialogData.type === 'multiDetail',
                ...this.dData,
                ...row,
              },
            };
            break;
          case 'detail':
            this.dialogBillDetailData = {
              show: true,
              type: row.lineType,
              title: '明细',
              data: {
                ...this.dData,
                ...row,
                feeType: row.lineType === '基本费' ? 'BASIC' : 'PENAL',
                businessCode: businessCodeList[this.dialogData.type],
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
              payPenals.push(...item.unPayPenalList);
              delete item.penalPaidAmount_after;
              delete item.penalPendingAmount_after;
              item.penalPaidAmount_after = this.Big(item.penalPaidAmount).plus(item.penalAmount).toNumber();
              item.penalPendingAmount_after = '0.00';
            }
          });
        });
        return { payOrders, payPenals };
      },
      // 点击支付,并开启弹窗
      handlePay() {
        const { payOrders, payPenals } = this.handleTableData();
        this.dialogPayData = {
          type: this.detailType,
          show: true,
          data: {
            amountTotalPending: this.amountTotalPending,
            inputTotal: this.inputTotal,
            ...this.dData,
            payRange: this.payRange,
            payOrders,
            payPenals,
            multipleTable: this.multipleTable,
            deductAmount: this.deductResult.deductAmount,
            productList: this.deductResult.productList,
          },
        };
      },
      // 减免规则校验，只有当月有违约金并且当月和往月的基本费全缴，才减免该收费项
      checkedAmount: debounce(function (val) {
        let result = {};
        // 如果配置了减免本月违约金
        if (this.panelConfig?.deductionFlag) {
          // 是否本月
          const getIsCurMonth = (item) => item.receivableMonth === formatTime(new Date(), '{y}-{m}');
          // 收费项匹配
          const getIsMatchProduct = (item1, item2) => item1.productId === item2.productId;
          // 用来判断是基本费还是收费项
          const hasOwn = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
          // 用来判断是否有基本费或者违约金
          const hasAmount = (amount) => !!Number(amount);

          // 减免的收费项集合
          const productInfoList = [];

          const curMonthItem = this.multipleTable.find(getIsCurMonth);
          // 勾选了本月，则从本月中找出可能需要减免的收费项，即本月有违约金且基本费选缴了
          if (curMonthItem) {
            // billItems 为本月的收费项集合，detailList 为收费项集合中拆出来的基本费和违约金集合
            const { billItems, detailList } = curMonthItem;
            // 遍历收费项，然后从基本费和违约金集合中判断是否可能减免，可能减免的 push 到 productInfoList
            billItems.forEach((billItem) => {
              let item = { ...billItem };
              // 减免标识
              let flag = true;
              for (let i = 0; i < detailList.length; i++) {
                const detail = detailList[i];
                if (getIsMatchProduct(item, detail)) {
                  item = {
                    ...item,
                    ...detail,
                  };
                  // 当月如果有基本费但是没有勾选基本费或者没有违约金则不减免
                  if (
                    (hasOwn(detail, 'isCheckBasic') && hasAmount(detail.productPendingAmount) && !detail.isCheckBasic) ||
                    (hasOwn(detail, 'isCheckPenalty') && !hasAmount(detail.penalAmount))
                  ) {
                    flag = false;
                    break;
                  }
                }
              }
              if (flag) {
                productInfoList.push(item);
              }
            });
          }

          // 每个月份勾选了哪些收费项的基本费
          const monthBasicCheckedProductObj = {};
          this.multipleTable.forEach((monthItem) => {
            monthBasicCheckedProductObj[monthItem.receivableMonth] = monthItem.detailList
              ?.filter((detail) => hasOwn(detail, 'isCheckBasic') && detail.isCheckBasic)
              .map((detail) => detail.productId);
          });

          // 遍历除当月外的其他月份
          this.allTableData.forEach((item) => {
            if (getIsCurMonth(item) || !productInfoList.length) return;
            const { detailList } = item;
            for (let i = 0; i < detailList.length; i++) {
              const detail = detailList[i];
              const product = productInfoList.find((info) => getIsMatchProduct(detail, info));
              if (product) {
                // 如果往月有基本费但是没有勾选则不减免
                if (
                  hasOwn(detail, 'isCheckBasic') &&
                  hasAmount(detail.productPendingAmount) &&
                  !(
                    monthBasicCheckedProductObj[item.receivableMonth] &&
                    monthBasicCheckedProductObj[item.receivableMonth].includes(detail.productId)
                  )
                ) {
                  productInfoList.splice(productInfoList.indexOf(product), 1);
                }
              }
            }
          });
          const getTotal = (list, field) =>
            list.reduce((total, item) => {
              return this.Big(total).plus(item[field]).toNumber();
            }, 0);
          const hasCheckPenaltyProductInfoList = productInfoList.filter((product) => product.isCheckPenalty);
          const notCheckPenaltyProductInfoList = productInfoList.filter((product) => !product.isCheckPenalty);
          result = {
            deductAmount: getTotal(productInfoList, 'penalAmount'),
            productList: productInfoList.map((product) => product.productId),
            hasCheckDeductAmount: getTotal(hasCheckPenaltyProductInfoList, 'penalAmount'),
            notCheckDeductAmount: getTotal(notCheckPenaltyProductInfoList, 'penalAmount'),
          };
          this.inputTotal = this.Big(val).minus(result.hasCheckDeductAmount).toNumber();
          this.amountTotalPending = this.Big(val).minus(result.hasCheckDeductAmount).toNumber();
          this.deductResult = result;
          // console.log(
          //   `减免的收费项有（${productInfoList.map(
          //     (product) => product.productName
          //   )}），减免的收费项中勾选了违约金的有（${hasCheckPenaltyProductInfoList.map(
          //     (product) => product.productName
          //   )}），未勾选违约金的有（${notCheckPenaltyProductInfoList.map((product) => product.productName)}）`,
          //   result,
          //   this.allTableData,
          //   this.multipleTable,
          //   monthBasicCheckedProductObj
          // );
          return;
        }
        this.inputTotal = val;
        this.amountTotalPending = val;
        this.deductResult = result;
      }, 50),

      // 请求之后刷新弹窗
      async refreshDialog() {
        this.getTableList();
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
        this.inputTotal = 0;
        this.deductResult = {};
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
      color: $--color-text-primary;
    }
    &-foot {
      display: flex;
      justify-content: space-between;
      border: 1px solid #dddddd;
      border-top: 0px solid #dddddd;
      padding: 15px 10px;
    }
    .amount {
      color: $--color-text-primary;
      span {
        color: #f55023;
        font-weight: bolder;
      }
    }
  }
</style>
