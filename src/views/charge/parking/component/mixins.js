import { mapActions } from 'vuex';
import Big from 'big.js';
import dayjs from 'dayjs';
import { useProject } from '@/hooks/event/useProject';
import { RULES, BTN_LIST } from '../constant/fields.jsx';
import Api from '../service';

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
      },
      formData: {
        ref: null,
        rules: RULES,
        btnList: BTN_LIST,
        fieldList: [],
      },
    };
  },
  methods: {
    ...mapActions('selects', ['getSelectData']),
    initFormValue(data) {
      console.log(data);
      data.forEach((i) => {
        if (!(i.value in this.form)) this.$set(this.form, i.value, i.type === 'inputNumber' ? undefined : '');
      });
      this.form.projectName = useProject()?.projectName;
      this.form.projectId = useProject()?.projectId;
    },
    init(key) {
      console.log(key, 'monthCarInfo');
      key === 'parkProduct' &&
        this.getSelectData({
          apiName: 'parkProduct',
          params: {
            projectId: this.form.projectId,
          },
          alias: { label: 'name', value: 'id' },
        }).then((data) => {
          this.listTypeInfo.parkProduct = data;
          console.log(this.listTypeInfo.parkProduct);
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
            this.countAmount();
          })
          .catch(() => {
            this.form.cardCost = '';
            this.form.cycleEndTime = '';
            this.form.quantity = '';
            this.form.amount = '';
            this.form.renewalPeriod = '';
          });
    },
    countAmount() {
      if (this.form.quantity && this.form.cardCost) {
        this.form.amount = Big(this.form.cardCost).times(this.form.quantity).toNumber();
        const startDate = this.form.cycleEndTime || dayjs();
        const endDate = dayjs(startDate).add(this.form.quantity, 'month').subtract(1, 'day').format('YYYY/MM/DD');
        this.form.renewalPeriod = `${startDate} - ${endDate}`;
      }
    },
  },
};
