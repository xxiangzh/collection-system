<template>
  <div>
    <el-dialog
      title="总账退款"
      @close="handleClick('cancel')"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogRefundShow"
      width="1078px"
      top="40px"
      v-loading="loading"
    >
      <el-form ref="form" :model="form" label-width="80px">
        <elm-table
          border
          :columns="columns"
          :data="form.productDetails"
          :highlight-current-row="false"
          :showPagination="false"
          :max-height="500"
          class="poly-table-form mb-15"
        />
        <div
          class="table-row-add"
          @click="
            () => {
              form.productDetails.push({ ...productDetailItem });
            }
          "
          v-if="showRowAdd"
          ><i class="el-icon-plus"></i>添加收费项</div
        >
        <div class="pt-15" style="border-top: 1px solid #eee">
          <elm-form
            :ref-obj.sync="formData.ref"
            :data="form"
            :field-list="formData.fieldList"
            :rules="formData.rules"
            :list-type-info="listTypeInfo"
            label-width="80px"
            inline
            @handleEvent="handleEvent"
            style="position: relative; left: 10px"
          />
        </div>
        <div v-if="isTransferFee">
          <div class="title_wrap">
            <div class="icon_required">
              <span>*</span>
              <span>抵扣收费项</span>
            </div>
            <div class="line"></div>
          </div>
          <div class="mt-25">
            <estate-detail :product-arrears="productArrears" @updateEstate="updateEstate"></estate-detail>
          </div>
        </div>
        <el-form-item label="备注" class="mt-25" label-width="95px">
          <el-input
            type="textarea"
            v-model="form.remark"
            rows="3"
            class="wid_100"
            :show-word-limit="false"
            :placeholder="this.$receiptDes.summary"
          ></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('save')" v-preventReClick>确定</el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  // import ElmPopover from '@/components/Elm-popover/index.vue';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import EstateDetail from './component/EstateDetail.vue';
  import { formatTime } from '@/utils/util.js';
  import { FIELD_LIST_TOTAL_REFUND } from './constant/fields';
  import api from './service';

  const apiTypeMap = {
    getTotalRefundAmount: {
      odd: 'getTotalRefundOddAmount',
      park: 'getTotalRefundParkAmount',
    },
    totalRefund: {
      odd: 'totalRefundOdd',
      park: 'totalRefundPark',
    },
  };

  export default {
    name: 'DialogTotalRefund',
    props: {
      dialogData: {
        type: Object,
        default: () => {},
      },
    },
    components: {
      EstateDetail,
    },
    data() {
      return {
        columns: [],
        baseColumns: [
          {
            label: '物业项目',
            prop: 'projectName',
            width: 160,
            render: (h, { row }) => {
              return row.isEdit ? <el-input size="mini" v-model={row.projectName} disabled /> : <span>{row.projectName}</span>;
            },
          },
          {
            label: '收费项',
            prop: 'productId',
            maxWidth: 120,
            render: (h, { row, $index }) => {
              return row.isEdit ? (
                <el-form-item
                  prop={`productDetails.${$index}.productId`}
                  rules={[
                    {
                      required: true,
                      message: '不可为空',
                      trigger: 'change',
                    },
                  ]}
                >
                  <el-select
                    v-model={row.productId}
                    size="mini"
                    filterable
                    onChange={(val) => {
                      const item = this.unSelectedProductDetails.find((i) => i.productId === val);
                      row.productId = val;
                      row.productName = item.productName;
                      row.amount = item.amount;
                      row.refundAvailableAmount = item.refundAvailableAmount;
                      row.refundAmount = item.refundAmount;
                    }}
                  >
                    {this.unSelectedProductDetails.map((item) => {
                      return <el-option key={item.productId} label={item.productName} value={item.productId}></el-option>;
                    })}
                  </el-select>
                </el-form-item>
              ) : (
                <span>{row.productName}</span>
              );
            },
          },
          {
            label: '已收金额',
            prop: 'amount',
            width: 150,
            render: (h, { row }) => {
              return row.isEdit ? <el-input size="mini" v-model={row.amount} disabled /> : <span>{row.amount}</span>;
            },
          },
          {
            label: '已退金额',
            prop: 'refundedAmount',
            maxWidth: 150,
            render: (h, { row }) => {
              return row.isEdit ? (
                <el-input size="mini" v-model={row.refundedAmount} disabled />
              ) : (
                <span>{row.refundedAmount}</span>
              );
            },
          },
          // {
          //   label: '未退金额',
          //   prop: 'refundAvailableAmount',
          //   maxWidth: 150,
          //   render: (h, { row }) => {
          //     return row.isEdit ? (
          //       <el-input size="mini" v-model={row.refundAvailableAmount} disabled />
          //     ) : (
          //       <span>{row.refundAvailableAmount}</span>
          //     );
          //   },
          // },
          {
            label: '退款金额',
            prop: 'refundAmount',
            maxWidth: 150,
            render: (h, { row, $index }) => {
              return (
                <el-form-item
                  prop={`productDetails.${$index}.refundAmount`}
                  rules={[
                    {
                      required: true,
                      message: '不可为空',
                      trigger: 'blur',
                    },
                    {
                      validator: (_, value, callback) => {
                        if (value == null) {
                          callback('不可为空');
                        }
                        if (value / 1 > row.refundAvailableAmount) {
                          callback(`应小于未退金额${row.refundAvailableAmount}`);
                        }
                        callback();
                      },
                    },
                  ]}
                >
                  <el-input-number size="mini" controls={false} v-model={row.refundAmount} precision={2} min={0} />
                </el-form-item>
              );
            },
          },
          {
            label: '备注',
            prop: 'remark',
            width: 150,
            render: (h, { row }) => {
              const remark = row.remark || '-';
              return row.isEdit ? <el-input size="mini" value={remark} disabled /> : <span>{remark}</span>;
            },
          },
        ],
        operatColumns: [
          // {
          //   label: '操作',
          //   width: 100,
          //   prop: 'name',
          //   fixed: 'right',
          //   hidden: true,
          //   render: (h, { $index, row }) => {
          //     return (
          //       <div>
          //         {row.isEdit ? (
          //           <div>
          //             <el-button
          //               type="text"
          //               size="medium"
          //               on-click={() => {
          //                 if (this.validateField($index)) {
          //                   this.unSelectedProductDetails = this.unSelectedProductDetails.filter(
          //                     (i) => i.productId !== row.productId
          //                   );
          //                   row.isEdit = false;
          //                 }
          //               }}
          //             >
          //               保存
          //             </el-button>
          //             <el-button
          //               type="delete"
          //               size="medium"
          //               on-click={() => {
          //                 this.form.productDetails.splice($index, 1);
          //                 row.isEdit = false;
          //               }}
          //             >
          //               取消
          //             </el-button>
          //           </div>
          //         ) : (
          //           <div>
          //             <ElmPopover
          //               uniqueId={$index}
          //               on-confirm={() => {
          //                 this.unSelectedProductDetails.push(row);
          //                 this.form.productDetails.splice($index, 1);
          //               }}
          //             />
          //           </div>
          //         )}
          //       </div>
          //     );
          //   },
          // },
        ],
        form: {
          customerId: '',
          refundType: 'TO_ADVANCE',
          refundAmount: 0,
          actualRefundAmount: 0,
          refundWay: '',
          remark: '',
          productDetails: [],
        },
        formData: {
          ref: null,
          rules: {
            refundAmount: [
              {
                validator: (_, value, callback) => {
                  if (this.Big(value).eq(0)) {
                    callback('退款金额不能为0');
                  }
                  callback();
                },
              },
            ],
          },
          fieldList: FIELD_LIST_TOTAL_REFUND,
        },
        unSelectedProductDetails: [],
        loading: false,
        dialogRefundShow: true,
        productArrears: [],
        selectProductArrears: [],
        listTypeInfo: {
          refundTypeList: [],
          refundWayAllList: {},
          refundWayList: {},
          spaceList: {},
          customerList: [],
        },
        curDate: formatTime(new Date(), '{y}-{m}-{d}'),
        productDetailItem: {
          projectName: this.dialogData.projectName,
          productId: '',
          productName: '',
          amount: '',
          refundAvailableAmount: '',
          refundAmount: undefined,
          isEdit: true,
          remark: '',
        },
      };
    },
    created() {
      this.init();
    },
    computed: {
      // 是否物业费抵扣
      isTransferFee() {
        return this.form.refundType === 'TO_ADVANCE';
      },
      // 实退金额
      actualRefundAmount() {
        if (this.isTransferFee) {
          return this.selectProductArrears.reduce((prev, cur) => prev.plus(cur.deductAmount ?? 0), this.Big(0)).toNumber();
        } else {
          return this.refundAmount;
        }
      },
      // 总退款金额
      refundAmount() {
        return this.form.productDetails.reduce((prev, cur) => prev.plus(cur.refundAmount ?? 0), this.Big(0)).toNumber();
      },
      // 备注信息
      remark() {
        const text = `总账退款日期：${this.curDate}，退款类型：${this.listTypeInfo.refundTypeList[this.form.refundType]?.label}`;
        if (this.isTransferFee && this.selectProductArrears.length) {
          const str =
            this.selectProductArrears.reduce((prev, cur) => {
              if (cur.deductAmount > cur.arrearsAmount) {
                return `${prev}（${cur.productName}）、`;
              }
              return prev;
            }, '') ?? '';
          return str ? `${text}, 转入${str.slice(0, str.length - 1)}预收` : text;
        } else {
          return text;
        }
      },
      // 未退金额总计
      restAmount() {
        return this.form.productDetails.reduce((prev, cur) => prev.plus(cur.refundAvailableAmount ?? 0), this.Big(0)).toNumber();
      },
      showRowAdd() {
        return (
          this.unSelectedProductDetails?.length &&
          ((this.form.productDetails?.length && !this.form.productDetails[this.form.productDetails.length - 1]?.isEdit) ||
            !this.form.productDetails?.length)
        );
      },
    },
    watch: {
      refundAmount: {
        handler(val) {
          this.form.refundAmount = val;
        },
        immediate: true,
      },
      actualRefundAmount: {
        handler(val) {
          this.form.actualRefundAmount = val;
        },
        immediate: true,
      },
      remark: {
        handler(val) {
          this.form.remark = val;
        },
        immediate: true,
      },
      isTransferFee: {
        handler(val) {
          if (!val) {
            this.columns = [...this.baseColumns, ...this.operatColumns];
          } else {
            this.columns = [...this.baseColumns];
          }
          this.$findItem(this.formData.fieldList, 'spaceId').required = val;
          this.$findItem(this.formData.fieldList, 'customerId').required = val;
          this.$nextTick(this.formData.ref?.clearValidate);
          const refundWayList = { ...this.listTypeInfo.refundWayAllList };
          if (!val) {
            delete refundWayList.DEDUCT;
          }
          this.listTypeInfo.refundWayList = refundWayList;
          if (!refundWayList[this.form.refundWay]) {
            this.form.refundWay = '';
          }
        },
        immediate: true,
      },
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        // 收费项列表
        api
          .req({ projectId: this.dialogData.projectId }, apiTypeMap.getTotalRefundAmount[this.dialogData.apiType])
          .then(({ data }) => {
            this.form.productDetails = data.map((i) => {
              const amount = i.payAmount;
              let refundAvailableAmount = this.Big(amount).plus(i.refundAmount).toFixed(2);
              refundAvailableAmount = this.Big(refundAvailableAmount).gte(0) ? refundAvailableAmount : '0.00';
              return {
                projectName: this.dialogData.projectName,
                productId: i.productId,
                productName: i.productName,
                amount,
                refundAvailableAmount,
                refundAmount: refundAvailableAmount,
                isEdit: false,
                refundedAmount: this.Big(i.refundAmount).abs().toFixed(2),
              };
            });
          });

        this.formData.fieldList.find((i) => i.list === 'spaceList').el['remote-method'] = (name) => this.getSpaceList(name);
        this.getSpaceList();

        // 退款类型
        useDictionary('RFDTP').then((data) => {
          this.listTypeInfo.refundTypeList = data;
        });

        // 退款方式
        useDictionary('RFDWY', [], { isAuth: true }).then((data) => {
          this.listTypeInfo.refundWayAllList = data;
          this.listTypeInfo.refundWayList = data;
        });
      },
      validateField(index) {
        let result = true;
        for (const item of this.$refs.form.fields) {
          if (item.prop.split('.')[1] / 1 === index) {
            // eslint-disable-next-line no-loop-func
            this.$refs.form.validateField(item.prop, (error) => {
              if (error !== '') {
                result = false;
              }
            });
          }
          if (!result) break;
        }
        return result;
      },

      updateEstate(list) {
        this.selectProductArrears = list.filter((item) => item.isChecked);
        this.$nextTick(() => {
          if (this.selectProductArrears.length > 0) {
            if (this.Big(this.restAmount).lt(this.form.refundAmount)) {
              return this.$message.warning(
                `各项抵扣收费项总计金额为${this.form.refundAmount.toFixed(2)}超过了未退金额${
                  this.restAmount
                },请修改输入的转入金额`
              );
            }
          }
        });
      },
      validProduct() {
        return new Promise((resolve) => {
          if (!this.form.productDetails.length) {
            return this.$message.warning('收费项不能为空');
          }
          if (this.form.refundType === 'TO_ADVANCE') {
            if (this.selectProductArrears.length <= 0) {
              return this.$message.warning('请先勾选需要抵扣的收费项');
            } else {
              const item = this.selectProductArrears.find((tem) => tem.deductAmount === undefined || tem.deductAmount === 0);
              if (item) {
                return this.$message.warning(`请输入收费项:${item.productName} 需要抵扣的金额`);
              }
              if (this.Big(this.restAmount).lt(this.form.refundAmount)) {
                return this.$message.warning(
                  `各项抵扣收费项总计金额为${this.form.refundAmount.toFixed(2)}超过了未退金额${
                    this.restAmount
                  },请修改输入的转入金额`
                );
              }
              if (!this.Big(this.form.actualRefundAmount).eq(this.form.refundAmount)) {
                return this.$message.warning('转入金额总计和退款金额不相等');
              }
            }
          }
          resolve();
        });
      },
      // 抵扣的物业费 分到各项
      dealRefundAmountItem(data, total) {
        const list = JSON.parse(JSON.stringify(data));
        let sum = total;
        let result = [];
        if (this.isTransferFee) {
          list.forEach((cur) => {
            if (sum === 0) {
              cur.refundAmount = 0;
              return false;
            }
            if (cur.refundAvailableAmount >= sum) {
              cur.refundAmount = sum;
              sum = 0;
            } else {
              cur.refundAmount = cur.refundAvailableAmount;
              sum = this.Big(sum).minus(cur.refundAvailableAmount).toNumber();
            }
            result.push(cur);
          });
        } else {
          result = list;
        }
        return result;
      },
      async handleEvent(evName, value) {
        switch (evName) {
          case 'spaceId':
            // 客户字段
            this.form.customerId = '';
            this.form.customerType = '';
            this.form.customerName = '';
            this.form.customerMobile = '';
            this.listTypeInfo.customerList = value ? this.listTypeInfo.spaceList[value].customers : [];

            // 计费对象字段;
            const { sourceId, type, fullName } = value ? this.listTypeInfo.spaceList[value] : {};
            this.form = {
              ...this.form,
              chargeObjectId: sourceId,
              chargeObjectType: type,
              chargeObjectName: fullName,
            };

            this.handleEvent('customerId', '');
            break;
          case 'customerId':
            if (value) {
              const {
                id: customerId,
                type: customerType,
                name: customerName,
                mobile: customerMobile,
              } = this.listTypeInfo.customerList.find((i) => i.id === value);
              this.form = {
                ...this.form,
                customerId,
                customerType,
                customerName,
                customerMobile,
              };
              this.getEstateDetail();
            } else {
              this.productArrears = [];
              this.selectProductArrears = [];
            }
            break;
          default:
            break;
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'cancel':
            this.$emit('input', false);
            break;
          case 'save':
            await Promise.all([this.$refs.form.validate(), this.formData.ref.validate()]);
            this.validProduct()
              .then(() => {
                const toFixedNum = (val) => {
                  return this.Big(val).toFixed(2);
                };
                let text = '';
                if (!this.isTransferFee) {
                  text = `本次直接退款金额为：<span>${toFixedNum(this.form.refundAmount)}</span>元，请确认!`;
                } else {
                  text = `<div class="content_top">
                          <i class="el-icon-warning"></i>
                        本次退款,各项抵扣收费项总计金额为：<span>${toFixedNum(this.form.refundAmount)}元</span>，请确认!</div>
                        <ul class="detali_desc">`;
                  this.selectProductArrears.forEach((item) => {
                    text += `<li>
                            <div class="item_name" title="${item.productName.length > 7 ? item.productName : ''}">
                              <div class="item_productName">${item.productName}</div>
                              <div class="item_flag">：</div>
                             </div>
                            <div>
                              欠费金额：<span>${toFixedNum(item.arrearsAmount)}</span>元，转入金额：<span>${toFixedNum(
                      item.deductAmount
                    )}</span>元${item.advanceAmount != null ? `，预收金额：<span>${toFixedNum(item.advanceAmount)}</span>元` : ''}
                            </div>
                          </li>`;
                  });
                  text += `<ul>`;
                }
                this.$confirm(text, '退款确认', {
                  dangerouslyUseHTMLString: true,
                  confirmButtonText: '确定',
                  cancelButtonText: '返回',
                  customClass: 'danger-msg small-btn',
                })
                  .then(async () => {
                    this.loading = true;
                    const { refundType } = this.form;
                    const params = {
                      ...this.dialogData,
                      ...this.form,
                      details: this.form.productDetails.filter((item) => this.Big(item.refundAmount).gt(0)), // this.dealRefundAmountItem(this.form.productDetails, this.refundAmount),
                      deductProductDetails:
                        refundType === 'REFUND'
                          ? []
                          : this.selectProductArrears.map((tem) => {
                              return {
                                deductAmount: tem.deductAmount,
                                productId: tem.productId,
                                productName: tem.productName,
                                remark: tem.remark,
                              };
                            }),
                    };
                    try {
                      await api.req(params, apiTypeMap.totalRefund[this.dialogData.apiType]);
                      this.$message.success('退款成功');
                      this.loading = false;
                      this.$emit('input', false);
                    } catch (error) {
                      this.loading = false;
                    }
                  })
                  .catch(() => {});
              })
              .catch((err) => {
                console.log(err);
              });
            break;
          default:
            break;
        }
      },
      // 计费对象输入搜索
      async getSpaceList(name) {
        const _item = this.formData.fieldList.find((i) => i.list === 'spaceList');
        _item.el.loading = true;
        this.listTypeInfo.spaceList = await this.getSelectData({
          apiName: 'spaceList',
          params: {
            projectId: this.dialogData.projectId,
            isOnlyHouse: true,
            name,
            isIncludeDisabled: true,
            isIncludeDisabledCustomer: true,
          },
          isCancel: true,
          keepRest: true,
          alias: { label: 'fullName', value: ['sourceId', 'type'] },
        });
        _item.el.loading = false;
      },
      async getEstateDetail() {
        const { chargeObjectId, chargeObjectName, chargeObjectType, customerId, customerType } = this.form;
        const { projectId } = this.dialogData;
        api
          .req({ projectId, chargeObjectId, chargeObjectName, chargeObjectType, customerId, customerType }, 'getEstateDetail')
          .then(({ data }) => {
            this.productArrears = data.productArrears ?? [];
          });
      },
    },
  };
</script>

<style lang="scss" scoped>
  .normal-dialog {
    .table-row-add {
      width: 100%;
      padding: 8px 0;
      background: rgba(45, 115, 218, 0.1);
      color: #2d73da;
      text-align: center;
      margin-top: 10px;
      cursor: pointer;
    }
    ::v-deep.el-dialog {
      max-height: calc(100% - 50px);
    }
    ::v-deep.el-dialog__body {
      max-height: calc(100vh - 180px);
      overflow-y: auto;
    }
  }
  .title_wrap {
    display: flex;
    align-items: center;
    margin: 8px 0;
    .icon_required {
      flex: 0 0 100px;
      > span:first-child {
        color: #f56c6c;
        margin-right: 4px;
      }
      > span:last-child {
        margin-right: 12px;
      }
    }
    .line {
      width: 100%;
      height: 1px;
      background: #eeeeee;
    }
  }
  .normal-dialog ::v-deep.elm-form .el-form-item__content .el-textarea.wid_100 {
    width: 100%;
  }

  .normal-dialog::v-deep .el-form-item.one-line {
    width: 100%;
    height: 1px;
    background: #eee;
  }
</style>
