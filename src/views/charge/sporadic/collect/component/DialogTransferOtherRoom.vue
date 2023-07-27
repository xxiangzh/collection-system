<template>
  <div>
    <el-dialog
      title="转其他房间退款"
      @close="handleClick('cancel')"
      lock-scroll
      class="normal-dialog sporadic-collect-dialog"
      :visible.sync="dialogTransferOtherRoomShow"
      width="1015px"
      top="40px"
      v-loading="loading"
    >
      <div class="chargeObjectName">计费对象：{{ updateRow.chargeObjectName }}</div>
      <el-form ref="form" :model="form" label-width="80px">
        <elm-table
          border
          :columns="columns"
          :data="form.productDetails"
          :highlight-current-row="false"
          :showPagination="false"
          :max-height="500"
          class="poly-table-form"
        />
        <div class="mt-25 mb-25">
          <el-row>
            <el-col :span="8">
              <el-form-item
                label="退款类型"
                prop="refundType"
                :rules="[
                  {
                    required: true,
                    message: '退款类型不可为空',
                    trigger: 'blur',
                  },
                ]"
                label-width="95px"
              >
                <el-select v-model="form.refundType" placeholder="请选择退款类型" disabled style="width: 220px">
                  <el-option
                    v-for="item in listTypeInfo.refundTypeList"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                label="客户"
                prop="chargeObj"
                :rules="[
                  {
                    required: true,
                    message: '客户不可为空',
                    trigger: 'blur',
                  },
                ]"
                label-width="90px"
              >
                <elm-virtual-select
                  v-model="form.chargeObj"
                  value-key="_uniqueId"
                  filterable
                  remote
                  placeholder="请输入客户名称或房间号"
                  style="width: 220px"
                  :remote-method="customerRemoteMethod"
                  :loading="customerRemoteLoading"
                  @change="handelChargeObjChange"
                  clearable
                >
                  <elm-virtual-option
                    v-for="item in listTypeInfo.chargeObjList"
                    :key="'' + item.id + item.customerId"
                    :label="item.combinedSpaceInfo || item.fullName"
                    :value="item"
                  >
                  </elm-virtual-option>
                </elm-virtual-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                label="退款金额"
                prop="refundAmount"
                :rules="[
                  {
                    required: true,
                    message: '退款金额不可为空',
                    trigger: 'blur',
                  },
                ]"
                label-width="90px"
              >
                <el-input v-model="form.refundAmount" disabled style="width: 220px"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        <div>
          <div class="title_wrap">
            <div class="icon_required">
              <span>*</span>
              <span>抵扣收费项</span>
            </div>
            <div class="line"></div>
          </div>
          <div class="mt-25">
            <transfer-other-estate-detail
              :product-arrears="productArrears"
              @updateEstate="updateEstate"
            ></transfer-other-estate-detail>
          </div>
        </div>
        <el-form-item label="备注" class="mt-25" label-width="95px">
          <el-input type="textarea" v-model="form.remark" rows="3" class="wid_100" :show-word-limit="false"></el-input>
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
  import Api from '../service/api';
  import { fetch } from '../service/interactors';
  import TransferOtherEstateDetail from './TransferOtherEstateDetail.vue';
  import { formatTime } from '@/utils/util.js';

  export default {
    name: 'DialogRefund',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    components: {
      TransferOtherEstateDetail,
    },
    data() {
      return {
        columns: [
          {
            label: '收费项',
            prop: 'productId',
            maxWidth: 120,
            render: (h, { row }) => {
              return <span>{row.productName}</span>;
            },
          },
          {
            label: '收款日期',
            prop: 'chargeTime',
            width: 160,
            render: (h, { row }) => {
              return <span>{row.chargeTime}</span>;
            },
          },
          {
            label: '实收金额',
            prop: 'amount',
            width: 150,
            render: (h, { row }) => {
              return <span>{row.amount}</span>;
            },
          },
          {
            label: '未退金额',
            prop: 'refundAvailableAmount',
            maxWidth: 150,
            render: (h, { row }) => {
              return <span>{row.refundAvailableAmount}</span>;
            },
          },
        ],
        form: {
          refundType: 'TO_OTHER',
          chargeObj: {},
          refundAmount: 0,
          refundWay: '',
          remark: '',
          productDetails: [],
        },
        loading: false,
        dialogTransferOtherRoomShow: true,
        productArrears: [],
        selectProductArrears: [],
        listTypeInfo: {
          refundTypeList: {
            TO_OTHER: { label: '转其他房间物业费', value: 'TO_OTHER' },
          },
          chargeObjList: [],
        },
        curDate: formatTime(new Date(), '{y}-{m}-{d}'),
        customerRemoteLoading: false,
      };
    },
    created() {
      this.init();
    },
    computed: {
      // 总退款金额
      refundAmount() {
        return this.selectProductArrears.reduce((prev, cur) => prev.plus(cur.deductAmount ?? 0), this.Big(0)).toNumber();
      },
      // 备注信息
      remark() {
        const text = `退款日期：${this.curDate}，零星收款单号：${this.updateRow.no}，退款类型：${
          this.listTypeInfo.refundTypeList[this.form.refundType]?.label
        }`;
        return text;
      },
      // 未退金额总计
      restAmount() {
        return this.form.productDetails.reduce((prev, cur) => prev.plus(cur.refundAvailableAmount ?? 0), this.Big(0)).toNumber();
      },
    },
    watch: {
      refundAmount: {
        handler(val) {
          this.form.refundAmount = val;
        },
        immediate: true,
      },
      remark: {
        handler(val) {
          this.form.remark = val;
        },
        immediate: true,
      },
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      async init() {
        // 收费项列表
        fetch({ serialNo: this.updateRow.no }, 'getOddDetails').then((data) => {
          this.form.productDetails = data?.productDetails.reduce((pre, i) => {
            if (i.refundAvailableAmount > 0) {
              pre.push({
                ...i,
                refundAmount: i.refundAvailableAmount,
                chargeTime: this.updateRow.chargeTime,
              });
            }
            return pre;
          }, []);
        });
      },

      getEstateDetail() {
        const {
          projectId,
          sourceId: chargeObjectId,
          fullName: chargeObjectName,
          type: chargeObjectType,
          customerId,
          customerType,
        } = this.form.chargeObj;
        fetch(
          { projectId, chargeObjectId, chargeObjectName, chargeObjectType, customerId, customerType },
          'getEstateDetail'
        ).then((data) => {
          this.productArrears = data.productArrears ?? [];
        });
      },

      customerRemoteMethod(query) {
        if (query !== '') {
          this.customerRemoteLoading = true;
          Api.coreApi(
            {
              projectId: this.updateRow.projectId,
              keyWord: query,
            },
            'listbycustomernew'
          )
            .then(({ data: chargeObjList }) => {
              this.customerRemoteLoading = false;
              this.listTypeInfo.chargeObjList = chargeObjList.filter((i) => {
                i._uniqueId = `${i.id}${i.customerId}`;
                return `${i.sourceId}` !== `${this.updateRow.chargeObjectId}` || i.type !== this.updateRow.chargeObjectType;
              });
            })
            .catch(() => {
              this.listTypeInfo.chargeObjList = [];
            });
        } else {
          this.listTypeInfo.chargeObjList = [];
        }
      },

      handelChargeObjChange(obj) {
        if (obj) {
          this.form.chargeObj = obj ?? {};
          this.getEstateDetail();
        } else {
          this.productArrears = [];
        }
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
          if (this.selectProductArrears.length <= 0) {
            return this.$message.warning('请先勾选需要抵扣的收费项');
          } else {
            const item = this.selectProductArrears.find((tem) => tem.deductAmount === undefined || tem.deductAmount === 0);
            if (item) {
              return this.$message.warning(`请输入收费项:${item.productName} 需要转入的金额`);
            }
            if (this.Big(this.restAmount).lt(this.form.refundAmount)) {
              return this.$message.warning(
                `各项抵扣收费项总计金额为${this.form.refundAmount.toFixed(2)}超过了未退金额${
                  this.restAmount
                },请修改输入的转入金额`
              );
            }
          }
          resolve();
        });
      },
      // 抵扣的物业费 分到各项
      dealRefundAmountItem(data, total) {
        const list = JSON.parse(JSON.stringify(data));
        let sum = total;
        const result = [];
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
        return result;
      },
      async handleClick(evName) {
        switch (evName) {
          case 'cancel':
            this.$emit('input', false);
            break;
          case 'save':
            this.$refs.form.validate((valid) => {
              if (valid) {
                this.validProduct()
                  .then(() => {
                    const toFixedNum = (val) => {
                      return this.Big(val).toFixed(2);
                    };
                    let text = '';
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
                      )}</span>元${
                        item.advanceAmount != null ? `，预收金额：<span>${toFixedNum(item.advanceAmount)}</span>元` : ''
                      }
                            </div>
                          </li>`;
                    });
                    text += `<ul>`;
                    this.$confirm(text, '退款确认', {
                      dangerouslyUseHTMLString: true,
                      confirmButtonText: '确定',
                      cancelButtonText: '返回',
                      customClass: 'danger-msg small-btn',
                    })
                      .then(async () => {
                        this.loading = true;
                        const {
                          refundAmount,
                          refundType,
                          remark,
                          refundWay,
                          chargeObj: { sourceId: chargeObjectId, type: chargeObjectType, customerId, customerType },
                        } = this.form;
                        const params = {
                          chargeSerialNo: this.updateRow.no,
                          projectId: this.updateRow.projectId,
                          details: this.dealRefundAmountItem(this.form.productDetails, this.refundAmount),
                          deductProductDetails: this.selectProductArrears.map((tem) => {
                            return {
                              deductAmount: tem.deductAmount,
                              productId: tem.productId,
                              productName: tem.productName,
                              remark: tem.remark,
                            };
                          }),
                          refundAmount,
                          refundType,
                          refundWay,
                          remark: remark ?? '',
                          chargeObjectId,
                          chargeObjectType,
                          customerId,
                          customerType,
                        };
                        try {
                          await fetch(params, 'refundtoother');
                          this.$message.success('退款成功');
                          this.loading = false;
                          this.$emit('input', false);
                          this.getTableData();
                        } catch (error) {
                          this.loading = false;
                        }
                      })
                      .catch(() => {});
                  })
                  .catch((err) => {
                    console.log(err);
                  });
              }
            });
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  .chargeObjectName {
    margin-bottom: 20px;
    font-size: 16px;
    font-weight: bolder;
    color: $--color-text-primary;
  }
  .normal-dialog {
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
  ::v-deep.elm-form .el-form-item__content .el-textarea.wid_100 {
    width: 100%;
  }
</style>
