/*
 * @Author: LenGxin
 * @Date: 2021-07-07 10:32:28
 * @Last Modified by: ChenJing
 * @Last Modified time: 2021-07-20 15:47:27
 * @Description: 列表模块接口
 */
import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  'charge-type': 'fee/category/page',
  'charge-link': 'fee/product/relation/page',
  'receivable-detail': 'receivable/page',
  'receivable-adjust': 'receivable/adjust/page',
  'receivable-meter': 'meter/reading/page',
  'receivable-config': 'receivable/config/page',
  'receivable-check': 'receivable/error/page',
  'receivable-arrearage': 'arrears/page',
  'share-way': 'shareRule/page',
  'receivable-share-detail': 'share/page',
  'falsify-detail': 'penal/page',
  'falsify-customer': 'penal/customerPenalPage',
  'receivable-payment-notice': 'payment/notice/page',
  'contract-check': 'contract/common/page',
  'contract-multi': 'contract/multi/page',
  'contract-rent': 'contract/rent/page',
};

export default {
  pageList(data, type) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
