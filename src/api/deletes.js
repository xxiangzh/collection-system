/*
 * @Author: LenGxin
 * @Date: 2021-07-07 10:31:25
 * @Last Modified by: LenGxin
 * @Last Modified time: 2021-07-22 15:28:01
 * @Description: 删除模块接口
 */
import request from 'configs/fetch';
import { service } from 'configs/baseUrl';
import { prefixUrlsObj } from '@/utils/util';

const { base, idc, finance } = service;

const urls = Object.assign(
  prefixUrlsObj(
    {
      'config-basic-config': 'fee/category/delete',
      'share-way': 'shareRule/delete',
      // 'config-sporadic-config-category': 'cal/fee/odd/category/delete',
      // 'config-sporadic-config-product': 'cal/fee/odd/product/delete',
      'contract-check': 'contract/common/delete',
      'contract-multi': 'contract/common/delete',
      'contract-rent': 'contract/common/delete',
      'config-charge-monthclose': 'config/charge/monthclose/delete',
      'charge-receipt-seal': 'chr/receipt/seal/delete',
      'config-receivable-template': 'tpl/delete',
      'config-news-push': 'noticePolicy/delete',
      'config-payment-methods': 'config/charge/org/custom/delete',
      'receivable-share-detail': 'shareMonth/deleteShareMonths',
      'config-charge-schedule': 'config/charge/bill/delete',
      'debt-reward-reward-setting': 'clear/config/remove',
    },
    base
  ),
  prefixUrlsObj(
    {
      'collection-reduction': 'urge/reduceRule/delete',
      'collection-strategy': 'urge/collectionRule/delete',
      'customer-collection': 'urge/receivableObject/setLawing',
      'sms-combination': 'urge/smsCombine/delete',
      'sms-blacklist': 'urge/smsexclude/remove',
    },
    idc
  ),
  prefixUrlsObj(
    {
      'fund-serial-list': 'fund/serial/del',
    },
    finance
  )
);

export default {
  delete(data, type) {
    return request({
      url: `${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
