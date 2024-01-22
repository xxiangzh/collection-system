import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base, core } = service;

const urls = {
  getSporadicValuation: 'cal/fee/odd/product/relation/page',
  getCustomerList: 'spc/space/pagebycustomer',
  getPublicAreaList: 'psn/renter/relation/publicAreaForOdd',
  getOddDetails: 'chr/charge/getOddDetails',
  advanceAccountList: 'chr/advanceaccount/details',
  getEstateDetail: 'chr/charge/arrears/product',
  refundtoother: '/chr/charge/refundtoother',
  listbycustomernew: '/spc/space/listbycustomernew',
  'set-red': 'chr/directInvalidConfirm',
};

export default {
  baseApi(data, type) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
  coreApi(data, type) {
    return request({
      url: `${core}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
