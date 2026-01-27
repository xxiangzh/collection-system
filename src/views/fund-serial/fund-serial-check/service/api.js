import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { finance, config, core } = service;

const urls = {
  update: `${finance}/serialCheck/update`,
  statsCount: `${finance}/serialCheck/count`,
  bankInfoList: `${config}/tools/bankInfo/list`,
  getFundsTreeList: `${core}/org/employee/orgAuth/fundsTreeList`,
};

export default {
  baseApi(data, type) {
    return request({
      url: `${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
