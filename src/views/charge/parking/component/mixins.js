import { mapActions, mapState } from 'vuex';
import { Loading } from 'element-ui';
import Big from 'big.js';
import dayjs from 'dayjs';
import { useProject } from '@/hooks/event/useProject';
import { ownerMobileUrl } from '@/configs/baseUrl';
import { RULES, BTN_LIST } from '../constant/fields.jsx';
import Api from '../service';
import pApi from '@/api/pay';
import { setPay } from '@/api/common';

function getPayMonthNum() {
  const data = [];
  let i = 1;
  do {
    data.push({
      label: `${i}个月`,
      value: i,
    });
    i++;
  } while (i <= 12);
  return data;
}

export default {
  data() {
    return {
      listTypeInfo: {
        parkProduct: [], // 停车收费项
        parkSpace: {}, // 车场
        payMonthNum: getPayMonthNum(),
        businessCodeNum: [],
      },
      formData: {
        ref: null,
        rules: RULES,
        btnList: BTN_LIST,
        fieldList: [],
      },
      qrLoading: false,
    };
  },
  computed: {
    ...mapState({
      businessCodeEnums: (state) => state.dictionary.businessCodeEnums,
    }),
  },
  created() {
    this.listTypeInfo.businessCodeNum = this.businessCodeEnums;
  },
  methods: {
    ...mapActions('selects', ['getSelectData']),
    ...mapActions('table', ['getTableData']),

    initFormValue(data) {
      data.forEach((i) => {
        if (!(i.value in this.form) && i.value) this.$set(this.form, i.value, i.type === 'inputNumber' ? undefined : '');
      });
      this.form.projectName = useProject()?.projectName;
      this.form.projectId = useProject()?.projectId;
    },

    init(key) {
      key === 'parkProduct' &&
        this.getSelectData({
          apiName: 'parkProduct',
          params: {
            projectId: this.form.projectId,
          },
          alias: { label: 'name', value: 'id' },
        }).then((data) => {
          this.listTypeInfo.parkProduct = data;
        });

      key === 'parkSpace' &&
        this.getSelectData({
          apiName: 'parksList',
          params: {
            projectId: this.form.projectId,
          },
          alias: { label: 'name', value: 'id' },
        }).then((data) => {
          this.listTypeInfo.parkSpace = data;
        });

      key === 'monthCarInfo' &&
        Api.req({ carNo: this.form.plateNo, projectId: this.form.projectId }, 'getCarCardInfo')
          .then(({ data }) => {
            this.form.cardCost = data.cardCost;
            this.form.cycleEndTime = data.cycleEndTime ? dayjs(data.cycleEndTime).format('YYYY/MM/DD') : '';
            this.form.chargeObjectId = data.carCardId;
            this.countAmount();
          })
          .catch(() => {
            this.form.cardCost = '';
            this.form.cycleEndTime = '';
            this.form.quantity = '';
            this.form.amount = '';
            this.form.renewalPeriod = '';
          });

      key === 'customerInfo' &&
        Api.req({ plateNo: this.form.plateNo, projectId: this.form.projectId }, 'getCarSpace')
          .then(({ data }) => {
            this.form.customerName = data?.[0].customerName;
            this.form.customerType =
              data?.[0].customerType === 'OWNER' ? '业主' : data?.[0].customerType === 'RENTER' ? '业主' : '';
            this.form.customerMobile = data?.[0].customerMobile;
            this.form.fullName = data?.[0].fullName;
          })
          .catch(() => {
            this.form.customerName = '';
            this.form.customerType = '';
            this.form.customerMobile = '';
            this.form.fullName = '';
          });
    },

    countAmount() {
      if (this.form.quantity && this.form.cardCost) {
        this.form.amount = Big(this.form.cardCost).times(this.form.quantity).toNumber();
        let startDate = '';
        let endDate = '';
        if (this.form.cycleEndTime) {
          startDate = dayjs(this.form.cycleEndTime).add(1, 'day').format('YYYY/MM/DD');
          if (dayjs(startDate).date() / 1 === 1) {
            endDate = dayjs(startDate).add(this.form.quantity, 'month').subtract(1, 'day').format('YYYY/MM/DD');
          } else {
            endDate = dayjs(this.form.cycleEndTime).add(this.form.quantity, 'month').format('YYYY/MM/DD');
          }
        } else {
          startDate = dayjs().format('YYYY/MM/DD');
          endDate = dayjs().add(this.form.quantity, 'month').subtract(1, 'day').format('YYYY/MM/DD');
        }
        this.form.renewalPeriod = `${startDate} - ${endDate}`;
        this.form.remark = `月卡续费到${endDate}`;
      }
    },

    // 生成订单
    async createBill() {
      const requestParam = await pApi.pay(this.form, 'parkPay');
      return requestParam;
    },
    // 现金支付确认
    async handleCashPay() {
      const loading = Loading.service({
        lock: true,
        text: '支付中，请稍等',
        background: 'rgba(0, 0, 0, 0)',
        fullscreen: true,
      });
      try {
        await this.createBill();
        setTimeout(async () => {
          await this.getTableData();
          loading.close();
          this.$message.success('支付成功');
          this.dialogPayShow = false;
          this.handleCancel();
        }, 1000);
      } catch (error) {
        loading.close();
      }
    },
    // 扫码支付
    async createQr() {
      this.qrLoading = true;
      // 预缴费请求参数
      const requestParam = await this.createBill();
      // 支付流水号
      this.form.serialNo = requestParam.accountPayRequestParam.payRequestParam.serialNo;
      // 支付二维码
      this.form.qrcode = `${ownerMobileUrl()}#/paying?paySerialNo=${this.form.serialNo}&projectId=${this.form.projectId}`;
      // 存储支付参数-移动端使用
      await setPay({
        paySerialNo: this.form.serialNo, // 支付流水号
        // 用于显示在支付页
        payingContext: {
          curProjectInfo: {
            projectName: this.form.projectName, // 项目名称
            chargeObjectName: this.form.plateNo, // 车牌号
            customerName: this.form.customerName, // 客户名称
          },
          requestParam,
          chargeType: '月卡缴费',
        },
      });
      this.qrLoading = false;
    },
    handleCancel() {
      this.formData.ref.resetFields();
      this.$emit('input', false);
    },
  },
};
