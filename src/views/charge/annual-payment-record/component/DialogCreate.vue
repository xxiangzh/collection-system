<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog form-dialog"
    :visible.sync="dialogVisible"
    :width="dialogData.width"
    append-to-body
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      label-width="120px"
      @handleEvent="handleEvent"
    >
      <template slot="form-house">
        <el-select v-model="formData.data.house" placeholder="请选择">
          <el-option
            v-for="item in listTypeInfo.houseList"
            :key="item.value"
            :label="item.label"
            :value="item.value"
            :disabled="item.actStateCode !== 'ACT_ING'"
          >
            <span style="float: left">{{ item.label }}</span>
            <span style="float: right; color: inherit; font-size: 13px">{{
              { CAN_NOT_ACT: '不可参与', ACT_ALREADY: '已参与', ACT_ING: '可参与' }[item.actStateCode]
            }}</span>
          </el-option>
        </el-select>
      </template>
      <template slot="form-customerName">
        <el-input :value="houseInfo ? houseInfo.customerName : '-'" disabled style="width: 240px"></el-input>
      </template>
      <template slot="form-detail">
        <div v-if="houseInfo">
          <div class="title">
            预缴期间：
            <span v-if="advanceData">
              {{ advanceData.actDetails.productList | minMaxMonth }}
            </span>
          </div>
          <div class="content">
            <span>参与预缴奖励费用</span>
            <span style="cursor: pointer" @click="toDetail('act')">
              <span>{{ actAdvanceAmount }}</span>
              <i class="el-icon-arrow-right"></i>
            </span>
          </div>
          <div class="title">
            预缴期间：
            <span v-if="advanceData">
              {{ advanceData.unActDetails.productList | minMaxMonth }}
            </span>
          </div>
          <div class="content">
            <span>不参与预缴奖励费用</span>
            <span style="cursor: pointer" @click="toDetail('unAct')">
              <span>{{ unActAdvanceAmount }}</span>
              <i class="el-icon-arrow-right"></i>
            </span>
          </div>
          <div class="content" style="margin-top: 8px">
            <span>待缴账单费用</span>
            <span style="cursor: pointer" @click="toDetail('bill')">
              <span>{{ billAmount }}</span>
              <i class="el-icon-arrow-right"></i>
            </span>
          </div>
          <div class="content" style="border-top: none">
            <span>预缴余额抵扣</span>
            <span style="color: #2d73da">-{{ advanceAmount }}</span>
          </div>
          <div class="content total" style="border-top: none">
            <span>总计</span>
            <span>{{ totalAmount }}</span>
          </div>
        </div>
        <div v-else>暂无数据</div>
      </template>
    </elm-form>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick :loading="saveLoading"> 确认 </el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
    <DialogDetail v-if="dialogDetailData.show" v-model="dialogDetailData.show" :dialogData="dialogDetailData" />
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { useProjectList } from '@/hooks/event/useProject';
  import Api from '../service/api';
  import { formatTime } from '@/utils/util.js';
  import DialogDetail from './DialogDetail.vue';

  export default {
    components: { DialogDetail },
    props: ['dialogData'],
    data() {
      return {
        dialogVisible: false,
        saveLoading: false,
        listTypeInfo: {
          projectList: [],
          houseList: [],
          channelList: [
            { label: '现金', value: 'CASH_PAY' },
            { label: '转账', value: 'TRANSFER' },
            { label: 'POS', value: 'POS' },
            { label: '其他', value: 'OTHER' },
          ],
        },
        formData: {
          ref: null,
          data: {},
          rules: [],
          fieldList: [
            {
              label: '物业项目',
              value: 'projectId',
              type: 'select',
              list: 'projectList',
              event: 'projectId',
              required: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {},
            },
            {
              label: '手机号',
              value: 'mobile',
              type: 'input',
              event: 'mobile',
              required: true,
              el: {
                clearable: true,
              },
            },
            {
              label: '房间号',
              value: 'house',
              event: 'house',
              type: 'slot',
              required: true,
            },
            {
              label: '客户名称',
              value: 'customerName',
              type: 'slot',
            },
            {
              label: '费用明细',
              value: 'detail',
              type: 'slot',
            },
            {
              label: '选择支付方式',
              value: 'payChannel',
              type: 'select',
              list: 'channelList',
              required: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {},
            },
          ],
        },
        billData: null,
        advanceData: null,
        dialogDetailData: {
          show: false,
          data: {},
        },
      };
    },
    filters: {
      minMaxMonth(list) {
        let max;
        let min;
        list.forEach(({ receivableMonth }) => {
          if (!max || new Date(receivableMonth).getTime() > new Date(max).getTime()) {
            max = receivableMonth;
          }
          if (!min || new Date(receivableMonth).getTime() < new Date(min).getTime()) {
            min = receivableMonth;
          }
        });
        if (!min || !max) return '';
        return `${formatTime(min, '{y}年{m}月')}-${formatTime(max, '{y}年{m}月')}`;
      },
    },
    computed: {
      houseInfo() {
        return this.listTypeInfo.houseList.find((item) => item.value === this.formData.data.house);
      },

      actAdvanceAmount() {
        return this.advanceData?.actDetails?.sumTotalAdvanceAmount ?? '0.00';
      },
      unActAdvanceAmount() {
        return this.advanceData?.unActDetails?.sumTotalAdvanceAmount ?? '0.00';
      },
      advanceAmount() {
        return this.advanceData?.advanceDetails?.sumTotalAdvanceAmount ?? '0.00';
      },
      billAmount() {
        return this.billData?.sumTotalPendingAmount ?? '0.00';
      },
      totalAmount() {
        return this.Big(this.actAdvanceAmount)
          .plus(this.unActAdvanceAmount)
          .plus(this.billAmount)
          .minus(this.advanceAmount)
          .toFixed(2);
      },
    },
    watch: {
      async houseInfo(houseInfo) {
        if (houseInfo) {
          const { chargeObjectId, chargeObjectType, customerId, customerType, actProductIds, projectId } = this.houseInfo;
          const params = {
            chargeObjectId,
            chargeObjectType,
            customerId,
            customerType,
            projectId,
          };
          const [{ data: billData }, { data: advanceData }] = await Promise.all([
            Api.baseApi(params, 'getBill'),
            Api.baseApi(
              {
                ...params,
                productIdList: actProductIds,
              },
              'getAdvance'
            ),
          ]);
          console.log(billData, advanceData);
          this.billData = billData;
          this.advanceData = advanceData;
        } else {
          this.$set(this.formData.data, 'house', '');
        }
      },
    },
    async created() {
      this.dialogVisible = true;
      const { projectId, projectList } = await useProjectList();
      this.listTypeInfo.projectList = projectList;
      this.formData.data = {
        projectId,
        ...this.dialogData.data,
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),

      async getHouseList() {
        const { mobile, projectId } = this.formData.data;
        const { data } =
          mobile && mobile.length === 11 && projectId
            ? await Api.baseApi(
                {
                  mobile,
                  projectId,
                },
                'houseList'
              )
            : { data: [] };
        const houseList = await Promise.all(
          data.map(async (item) => {
            // eslint-disable-next-line no-shadow
            const { chargeObjectId, chargeObjectType, customerId, customerType, actProductIds, projectId } = item;
            if (item.actStateCode === 'ACT_ING') {
              const { data: advanceData } = await Api.baseApi(
                {
                  chargeObjectId,
                  chargeObjectType,
                  customerId,
                  customerType,
                  projectId,
                  productIdList: actProductIds,
                },
                'getAdvance'
              );
              if (this.Big(advanceData?.actDetails?.sumTotalAdvanceAmount ?? '0.00').lte(0)) {
                item.actStateCode = 'CAN_NOT_ACT';
              }
            }
            return {
              ...item,
              label: item.chargeObjectName,
              value: `${item.projectId}-${item.chargeObjectId}-${item.customerId}`,
            };
          })
        );
        this.listTypeInfo.houseList = houseList;
      },

      async handleEvent(ev) {
        switch (ev) {
          case 'projectId':
          case 'mobile':
            this.getHouseList();
            break;
          case 'house':
            break;
          default:
            break;
        }
      },

      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            try {
              const valid = await this.formData.ref.validate();
              if (valid) {
                this.saveLoading = true;
                if (!this.Big(this.actAdvanceAmount).gt(0)) {
                  this.$message.warning('参与预缴奖励费用需大于0');
                  throw new Error();
                }
                if (!this.Big(this.totalAmount).gt(0)) {
                  this.$message.warning('总计需大于0');
                  throw new Error();
                }
                await this.$confirm(
                  '将直接核销用户所有欠费并预缴2025年上述所有费用<div style="text-align: center">是否确认提交</div>',
                  '提示',
                  {
                    dangerouslyUseHTMLString: true,
                    confirmButtonText: '提交',
                    cancelButtonText: '返回',
                    customClass: 'danger-msg small-btn',
                  }
                );
                await this.createBill();
                setTimeout(() => {
                  this.getTableData();
                  this.$message.success('操作成功');
                  this.handleClick('cancel');
                }, 3000);
              }
            } catch (error) {
              this.saveLoading = false;
              console.log(error);
            }
            break;
          case 'cancel':
            this.dialogVisible = false;
            setTimeout(() => {
              this.saveLoading = false;
              this.$emit('input', false);
            }, 500);
            break;
          default:
            break;
        }
      },

      async createBill() {
        const { chargeObjectId, chargeObjectType, customerId, customerType, projectId } = this.houseInfo;
        const {
          data: { payOrders },
        } = await Api.baseApi(
          {
            ...this.advanceData,
            chargeObjectId,
            chargeObjectType,
            customerId,
            customerType,
            projectId,
          },
          'saveAdvance'
        );
        const payPenals = [];
        this.billData.bill.billDetails.forEach((item) => {
          item.billItems.forEach((tmp) => {
            payOrders.push(...tmp.unPayOrderList);
            payPenals.push(...tmp.unPayPenalList);
          });
        });

        const { userName, employeeId } = this.$store.state.user.userData;
        const requestParam = await Api.baseApi(
          {
            payOrders,
            payPenals,
            chargeBusinessType: 'NORMAL',
            advanceType: 'NORMAL',
            payAmount: this.totalAmount,
            projectId: this.formData.data.projectId,
            payChannel: 'PAY_OTHER',
            payWay: this.formData.data.payChannel,
            chargeChannel: 'WEB',
            isAnnualPayment: true,
            payeeUser: userName,
            chargeEmployeeId: employeeId,
          },
          'inputCharge'
        );
        return requestParam;
      },

      toDetail(type) {
        function transformBill(details) {
          const { productList, sumTotalAdvanceAmount } = details;
          const obj = {};
          productList.forEach(({ price, productId, productName, receivableMonth }) => {
            if (!obj[receivableMonth]) {
              obj[receivableMonth] = {
                billItems: [],
                receivableMonth,
              };
            }
            obj[receivableMonth].billItems.push({
              productPendingAmount: price,
              productId,
              productName,
              receivableMonth,
            });
          });
          return {
            billDetails: Object.values(obj),
            totalAmount: sumTotalAdvanceAmount,
          };
        }
        let bill = [];
        let title = '';
        let showPenal = false;
        switch (type) {
          case 'act':
            title = '参与奖励预缴金额明细';
            bill = transformBill(this.advanceData.actDetails);
            break;
          case 'unAct':
            title = '不参与奖励预缴金额明细';
            bill = transformBill(this.advanceData.unActDetails);
            break;
          case 'bill':
            title = '待缴账单费用';
            bill = { ...this.billData.bill, totalAmount: this.billAmount };
            showPenal = true;
            break;

          default:
            break;
        }
        this.dialogDetailData = {
          show: true,
          title,
          houseInfo: this.houseInfo,
          bill,
          showPenal,
        };
      },
    },
  };
</script>
<style lang="scss" scoped>
  .title {
    background: #f5f5f5;
    border: 1px solid #eeeeee;
    border-bottom: none;
    height: 32px;
    line-height: 32px;
    padding: 0 10px;

    font-size: 12px;
    color: #666666;
  }

  .content {
    background: #ffffff;
    box-shadow: 0px -1px 0px 0px rgba(238, 238, 238, 0.5);
    border: 1px solid #eeeeee;
    padding: 0 10px;

    font-size: 14px;
    line-height: 48px;

    display: flex;
    align-items: center;

    > span {
      flex: 1;
      &:nth-child(1) {
        border-right: 1px solid #eeeeee;
      }
      &:nth-child(2) {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        column-gap: 6px;
        font-weight: 600;
      }
    }
    &.total {
      background: #f4f8fd;
      > span {
        border-right: none;
      }
    }
  }
</style>
