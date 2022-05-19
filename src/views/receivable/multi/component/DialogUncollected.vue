<template>
  <el-dialog
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog arrearage"
    :visible.sync="dialogData.show"
    width="1300px"
    top="30px"
  >
    <div>
      <el-row class="dialogUncollected-table">
        <elm-table
          ref="multipleTable"
          :columns="columns"
          :data="tableData"
          highlight-current-row
          :showPagination="false"
          height="550"
          row-key="issueNo"
          v-loading="loading"
          @selection-change="handleSelectionChange"
        />
      </el-row>
      <div class="dialogUncollected-foot">
        <div>
          <div class="amount mb-10">
            缴费总额: <span>{{ amountTotal }}</span
            >元
          </div>
          <div>违约金: {{ liquidatedTotal }} 元</div>
        </div>
        <div>
          <el-button type="primary" @click="handlePay('scan')" :disabled="amountTotal <= 0">扫码支付</el-button>
          <el-button type="primary" @click="handlePay('cash')" :disabled="amountTotal <= 0">现金支付</el-button>
        </div>
      </div>
    </div>
    <!-- 支付弹窗 -->
    <pay v-if="dialogPayShow" v-model="dialogPayShow" :update-row="uData" @pay="handleCashPay"></pay>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapState } from 'vuex';
  import Big from 'big.js';
  import { ownerMobileUrl } from '@/configs/baseUrl';
  import { setPay } from '@/api/common';
  import { deepClone, formatTime } from '@/utils/util';
  import Pay from './Pay.vue';
  import Api from '../service/api';

  export default {
    name: 'DialogForm',
    props: ['dialogData'],
    components: {
      Pay,
    },
    computed: {
      ...mapState('user', ['userData']),
    },
    data() {
      return {
        dialogPayShow: false,
        uData: {},
        columns: [
          {
            type: 'selection',
            width: 50,
            reserveSelection: true,
          },
          {
            label: '期号',
            prop: 'issueNo',
            showOverflowTooltip: true,
          },
          {
            label: '开始日期',
            prop: 'startDate',
            showOverflowTooltip: true,
            render: (h, { row }) => <div>{formatTime(row.startDate, '{y}-{m}-{d}')}</div>,
          },
          {
            label: '结束日期',
            prop: 'endDate',
            showOverflowTooltip: true,
            render: (h, { row }) => <div>{formatTime(row.endDate, '{y}-{m}-{d}')}</div>,
          },
          {
            label: '应缴金额',
            prop: 'receivableAmount',
            showOverflowTooltip: true,
          },
          {
            label: '调整值',
            prop: 'adjustAmount',
            showOverflowTooltip: true,
          },
          {
            label: '违约金',
            prop: 'penaltyAmount',
            showOverflowTooltip: true,
          },
          {
            label: '实际应缴',
            prop: 'adjustedReceivableAmount',
            showOverflowTooltip: true,
          },
        ],
        dData: {},
        tableData: [],
        loading: false,
        amountTotal: 0,
        liquidatedTotal: 0,
        multipleTable: [],
      };
    },
    watch: {
      'dialogData.show': {
        handler(val) {
          if (val) {
            this.dData = deepClone(this.dialogData.data);
            this.getTableList();
          } else {
            // 关闭时初始化
            this.dData = {};
            this.tableData = [];
            this.$refs.multipleTable.clearSelection();
          }
        },
      },
    },
    methods: {
      async getTableList() {
        this.loading = true;
        const { data } = await Api.baseApi({ ...this.dialogData.data }, this.dialogData.type);
        this.tableData = data.overViewListVOS ?? [];
        this.dData = { ...this.dData, ...data };
        this.loading = false;
      },

      // 多选计算总额
      handleSelectionChange(rows) {
        this.multipleTable = rows;
        this.amountTotal = rows.reduce((pre, cur) => {
          return pre.plus(cur.adjustedReceivableAmount || 0);
        }, Big(0));
        this.liquidatedTotal = rows.reduce((pre, cur) => {
          return pre.plus(cur.penaltyAmount || 0);
        }, Big(0));
      },

      // 生成账单
      async createBill(evName) {
        try {
          const { chargeObjectId, chargeObjectType, contractNo, projectId, customerType } = this.dData;
          const { data } = await Api.baseApi(
            {
              chargeObjectId,
              chargeObjectType,
              contractNo,
              projectId,
              customerType,
              isCashPay: Boolean(evName === 'cash'),
              isPayPenal: true,
              contractPreviewIds: this.multipleTable.map((item) => item.contractPreviewId),
              payeeUser: this.userData?.userName,
              chargeEmployeeId: this.userData?.employeeId,
              chargeChannel: evName === 'cash' ? 'WEB' : 'WEB_2D_CODE',
            },
            'requestPayContractBill'
          );
          return evName === 'cash' ? 'success' : evName === 'scan' ? data : 'fail';
        } catch (error) {
          console.log(error);
          return 'fail';
        }
      },

      // 支付
      async handlePay(evName) {
        const payForm = {
          amount: this.amountTotal,
        };
        // 扫码支付
        if (evName === 'scan') {
          const payData = await this.createBill('scan');
          // 支付流水号
          payForm.serialNo = payData.accountPayRequestParam?.payRequestParam?.serialNo;
          // 操作人
          payData.accountPayRequestParam.payRequestParam.payeeUser = this.userData.userName;
          payData.accountPayRequestParam.payRequestParam.chargeEmployeeId = this.userData.employeeId;
          // 支付二维码
          payForm.qrcode = `${ownerMobileUrl()}#/billDetail?paySerialNo=${payForm.serialNo}&projectId=${this.dData.projectId}`;
          // 存储支付参数-移动端使用
          await setPay({
            paySerialNo: payForm.serialNo, // 支付流水号
            payingContext: {
              curProjectInfo: {
                projectName: this.dData.projectName, // 项目名称
                projectId: this.dData.projectId, // 项目ID
                chargeObjectName: this.dData.chargeObjectName, // 支付对象名称
                customerName: this.dData.customerName, // 客户名称
              },
              requestParam: {
                isPayPenal: true, // 是否勾选总违约金
                amount: payData.amount, // 支付金额
                accountPayRequestParam: payData.accountPayRequestParam, // 支付参数，由后台返回
                list: this.multipleTable, // 选中的账单
              },
              chargeType: '物业缴费', // 页面title
              chargeChannel: 'WEB_2D_CODE',
            },
          });
        }
        this.uData = { ...payForm, ...this.dData, isCashPay: Boolean(evName === 'cash') };
        this.dialogPayShow = true;
      },
      // 现金支付
      async handleCashPay() {
        const status = await this.createBill('cash');
        if (status === 'success') {
          this.$message.success('支付成功');
          this.dialogPayShow = false;
          this.getTableList();
        }
      },
    },
  };
</script>

<style lang="scss">
  .dialogUncollected {
    &-table {
      background: #f9f9f9;
      border: 1px solid #dddddd;
    }
    &-foot {
      display: flex;
      justify-content: space-between;
      border: 1px solid #dddddd;
      border-top: 0px solid #dddddd;
      padding: 15px 10px;
    }
  }
</style>
