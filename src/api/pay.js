import request from 'configs/fetch';
import { service } from 'configs/baseUrl';
import store from '@/store';
import { formatObj } from '@/utils/util';

const { base } = service;

const urls = {
  basicAdvancePay: 'chr/advanceaccount/charge',
  basicCharge: 'chr/charge/requestPayBill',
  parkPay: 'chr/charge/chargePark',
  multiCharge: 'chr/charge/requestPayContractBill',
  multiAdvancePay: 'chr/advanceaccount/charge/contract',
  createSporadicCollect: 'chr/charge/chargeOdd',
};

export default {
  // 支付操作
  pay(params, type) {
    // 操作人
    const { userName, employeeId } = store.state.user.userData;
    return new Promise(async (resolve, reject) => {
      try {
        const _params = {
          ...params,
          payWay: params.payChannel,
        };
        delete _params.payChannel;
        const { data } = await request({
          url: `${base}/${urls[type]}`,
          method: 'post',
          data: {
            ..._params,
            payeeUser: userName,
            chargeEmployeeId: employeeId,
          },
        });
        resolve(data);
      } catch (error) {
        reject(error);
      }
    });
  },
  // 获取支付方式列表
  payChannel: async function getPayChannel(params) {
    const { data } = await request({
      url: `${base}/config/charge/payway/list`,
      method: 'post',
      data: params,
    });
    return formatObj(data, { label: 'name', value: 'code' });
  },
};
