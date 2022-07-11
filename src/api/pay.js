import request from 'configs/fetch';
import { service } from 'configs/baseUrl';
import store from '@/store';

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
  pay(params, type) {
    // 操作人
    const { userName, employeeId } = store.state.user.userData;
    return new Promise(async (resolve, reject) => {
      try {
        const { data } = await request({
          url: `${base}/${urls[type]}`,
          method: 'post',
          data: {
            ...params,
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
};
