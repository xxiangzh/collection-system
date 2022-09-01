<template>
  <div>
    <el-dialog
      title="退款"
      @close="handleClick('cancel')"
      lock-scroll
      class="normal-dialog sporadic-collect-dialog"
      :visible.sync="dialogRefundShow"
      width="450px"
    >
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        :btnList="formData.btnList"
        label-position="left"
        :show-message="false"
        label-width="auto"
        :validate-on-rule-change="false"
        @handleClick="handleClick"
        @handleEvent="handleEvent"
      >
        <template v-slot:form-chargeObjectName>
          {{ formData.data.chargeObjectName }}
        </template>
        <template v-slot:form-chargeTime>
          {{ formData.data.chargeTime }}
        </template>
        <template v-slot:form-amount>
          {{ amount }}
        </template>
        <template v-slot:form-refundAmount>
          {{ refundAmount }}
        </template>
        <template v-slot:form-arrearsAmount>
          {{ formData.data.arrearsAmount || '0.00' }}
          <el-button size="mini" style="margin-left: 10px" @click="handleCollect">修改</el-button>
        </template>
      </elm-form>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('save')" v-preventReClick>确定</el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
    <DialogDetail :dialogData="dialogDetailData" hideOperate @confirm="getCollectParams" />
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { fetch } from '../service/interactors';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import DialogDetail from '@/views/receivable/basic/component/DialogDetail.vue';

  export default {
    name: 'DialogRefund',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    components: {
      DialogDetail,
    },
    data() {
      return {
        dialogDetailData: {
          show: false,
          title: '',
          type: '',
          data: [],
        },
        dialogRefundShow: true,
        listTypeInfo: {
          productList: [],
          refundTypeList: [],
          advanceAccountList: [],
        },
        selectProducts: [], // 选中的收费项
        collectParams: {}, // 收费弹窗传入的参数
        deductAmount: 0, // 扣款金额
        formData: {
          ref: null,
          data: {
            refundType: 'TO_ADVANCE',
            amount: 0,
            arrearsAmount: 0,
            refundAmount: 0,
            chargeObjectName: '11',
          },
          rules: {},
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
          fieldList: [
            {
              label: '计费对象',
              value: 'chargeObjectName',
              type: 'slot',
            },
            {
              label: '收费项',
              value: 'productIds',
              type: 'select',
              list: 'productList',
              event: 'productIds',
              required: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                multiple: true,
                'collapse-tags': false,
                clearable: true,
                filterable: true,
              },
            },
            {
              label: '收费日期',
              value: 'chargeTime',
              type: 'slot',
            },
            {
              label: '实收金额',
              value: 'amount',
              type: 'slot',
            },
            {
              label: '退款方式',
              value: 'refundType',
              type: 'select',
              event: 'refundType',
              list: 'refundTypeList',
              required: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                filterable: true,
              },
            },
            {
              label: '欠费金额',
              value: 'arrearsAmount',
              type: 'slot',
              show: false,
            },
            {
              label: '转预收金额', // 如果是refundType 是转预收和先抵扣再转预收，则显示转预收金额；其余两种方式，泽显示退款金额
              value: 'refundAmount',
              type: 'slot',
              show: true,
            },
            {
              label: '预收账户',
              value: 'advanceAccountId',
              type: 'select',
              list: 'advanceAccountList',
              required: true,
              show: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                filterable: true,
              },
            },
            {
              label: '备注',
              value: 'remark',
              type: 'input',
              el: {
                type: 'textarea',
                rows: 3,
                'show-word-limit': true,
                maxlength: '255',
              },
            },
          ],
        },
      };
    },
    mounted() {
      this.formData.data = { ...this.formData.data, ...this.updateRow };
      this.getList();
    },

    computed: {
      amount() {
        return this.selectProducts
          .reduce((prev, cur) => prev.plus(cur.amount), this.Big(0))
          .toNumber()
          .toFixed(2);
      },
      refundAmount() {
        const refundable = this.selectProducts
          .reduce((total, item) => {
            if (this.formData.data.productIds.includes(item.productId)) {
              return total.plus(item.refundAvailableAmount || 0);
            }
            return total;
          }, this.Big(0))
          .toNumber()
          .toFixed(2);
        // 所有收费项中的可退款相加 -抵扣金额 - (欠费金额)= 可退款金额
        const chargeAmount = this.Big(refundable)
          .minus(this.deductAmount)
          .minus(this.formData.data.arrearsAmount)
          .toNumber()
          .toFixed(2);
        return chargeAmount <= 0 ? 0 : chargeAmount;
      },
    },

    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      ...mapActions('selects', ['getSelectData']),
      async getList() {
        const { productDetails: data, deductAmount } = (await fetch({ serialNo: this.updateRow.no }, 'getOddDetails')) || [];
        this.selectProducts = data;
        this.deductAmount = deductAmount;
        this.listTypeInfo.productList = data.map((item) => ({ label: item.productName, value: item.productId, ...item }));
        // 全选所有收费项
        this.formData.data.productIds = data.map((item) => item.productId);
        this.listTypeInfo.refundTypeList = await useDictionary('RFDTP');
        const { advanceAccounts } = await fetch(
          {
            projectId: this.updateRow.projectId,
            chargeObjectId: this.updateRow.chargeObjectId,
            chargeObjectType: this.updateRow.chargeObjectType,
          },
          'advanceAccountList'
        );
        this.listTypeInfo.advanceAccountList = advanceAccounts.map((item) => ({
          label: item.accountName,
          value: item.accountId,
        }));
      },

      handleEvent(ev, val) {
        if (ev === 'refundType') {
          this.formData.fieldList.forEach((item) => {
            if (item.value === 'advanceAccountId') {
              item.show = ['TO_ADVANCE', 'DEDUCT_AND_ADVANCE'].includes(val);
            }
            if (item.value === 'refundAmount') {
              item.label = ['DEDUCT_AND_REFUND', 'REFUND'].includes(val) ? '退款金额' : '转预收金额';
            }
            if (item.value === 'arrearsAmount') {
              item.show = ['DEDUCT_AND_REFUND', 'DEDUCT_AND_ADVANCE'].includes(val);
            }
          });
          this.formData.data.arrearsAmount = 0;
          this.collectParams = {};
        }
        if (ev === 'productIds') {
          this.selectProducts = this.listTypeInfo.productList.filter((el) =>
            this.formData.data.productIds.includes(el.productId)
          );
        }
      },

      // 修改打开弹窗
      handleCollect() {
        this.dialogDetailData = {
          type: 'basicDetail',
          show: true,
          data: {
            chargeObjectId: this.updateRow.chargeObjectId,
            chargeObjectType: this.updateRow.chargeObjectType,
            chargeObjectName: this.updateRow.chargeObjectName,
            projectId: this.updateRow.projectId,
            projectName: this.updateRow.projectName,
            // collectAmount: this.formData.data.amount, // 传入实收金额用于判断是否超额
          },
          title: '常规应收详情',
        };
      },

      getCollectParams(params) {
        this.collectParams = params;
        this.formData.data.arrearsAmount = this.Big(params.amountTotalPending).toNumber().toFixed(2); // 欠费金额
      },

      async handleClick(evName) {
        switch (evName) {
          case 'cancel':
            this.$emit('input', false);
            break;
          case 'save':
            // 转预收和退款等于或小于0时，不允许保存
            if (['TO_ADVANCE', 'REFUND'].includes(this.formData.data.refundType) && this.refundAmount * 1 <= 0) {
              this.$message.error('退款金额须大于0');
              return;
            }
            // 所有方式退款金额小于0时，不允许保存
            if (this.refundAmount * 1 < 0) {
              this.$message.warning('抵扣金额必须大于0');
              return;
            }
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                const params = {
                  chargeSerialNo: this.updateRow.no,
                  projectId: this.updateRow.projectId,
                  details: this.selectProducts
                    .filter((el) => this.formData.data.productIds.includes(el.productId))
                    .map((el) => {
                      return {
                        price: el.price,
                        productId: el.productId,
                        productName: el.productName,
                        quantity: el.quantity,
                        refundAmount: el.refundAvailableAmount,
                        remark: el.remark,
                      };
                    }),
                  payOrders: this.collectParams?.payOrders,
                  payPenals: this.collectParams?.payPenals,

                  refundAmount: this.refundAmount,
                  advanceAccountId: this.formData.data.advanceAccountId,
                  refundType: this.formData.data.refundType,
                  remark: this.formData.data.remark,
                };
                await this.handleUpdate({
                  params,
                  text: '退款成功',
                });
                this.$emit('input', false);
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
  .normal-dialog {
    .refund-dialog-header {
      margin-bottom: 10px;
      color: #1b355a;
      .refund-dialog-total {
        font-weight: 600;
        font-size: 16px;
      }
      .refund-dialog-amount {
        color: #f55023;
        font-weight: bolder;
      }
    }
  }
  .sporadic-collect-dialog {
    .primary-color {
      color: #2d73da;
    }
    .waring-color {
      color: #f55023;
    }
    // .success-color {
    //   color: rgb(38, 189, 183);
    // }
    .amount {
      color: #1b355a;
      span {
        color: #f55023;
        font-weight: bolder;
      }
    }
  }
</style>
