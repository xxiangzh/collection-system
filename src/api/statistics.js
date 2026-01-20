/*
 * @Author: LenGxin
 * @Date: 2021-07-22 17:00:24
 * @Last Modified by: ChenJing
 * @Last Modified time: 2021-07-22 18:11:01
 * @Description: 统计模块
 */

import request from 'configs/fetch';
import { service } from 'configs/baseUrl';
import { prefixUrlsObj } from '@/utils/util';

const { base, idc, review, finance } = service;

const urls = Object.assign(
  prefixUrlsObj(
    {
      // 'config-basic-link': 'fee/product/relation/statistics',
      // 'receivable-detail': 'receivable/statistics',
      // 'receivable-adjust': 'receivable/adjust/statistics',
      // 'receivable-meter-house': 'meter/house/reading/statistics',
      // 'receivable-meter-share': 'meter/share/reading/statistics',
      // 'falsify-detail': 'penal/statistics',
      // 'falsify-customer': 'penal/customerStatistics',
      // 'receivable-payment-notice': 'payment/notice/statistics',
      // 'receivable-arrearage': 'arrears/statistics',
      // 'receivable-share-detail': 'shareMonth/statistics', // 分摊明细无需使用
      'contract-check': 'contract/check/statisByCheckStatus',
      'contract-multi': 'contract/multi/statisByStatus',
      'contract-rent': 'contract/rent/statisByStatus',
      'charge-parking': 'chr/charge/pagePark/sumAmount',
      'charge-sporadic-collect': 'chr/charge/pageOdd/sumAmount',
      'charge-serial-sharing-detail': 'serial/sharingSumAmount',
      'charge-collection-manage': 'chr/charge/pageCollection/sumAmount',
      'charge-refund-management': 'chr/charge/pageRefund/sumAmount',
      'charge-sporadic-refund': 'chr/charge/pageOddRefund/sumAmount',
      'charge-annual-payment-record': 'actRecord/statistics',
      'energy-give-alarm': 'engy/reading/pageWaitCheckStatistics',
      'charge-detail': 'chr/charge/page/sumAmount',
      'charge-serial-sharing-detail-records': 'serial/sharingWithdrawSumAmount',
    },
    base
  ),
  prefixUrlsObj(
    {
      'collection-reduction': 'urge/reduceRule/statis',
      'collection-strategy': 'urge/collectionRule/statis',
      'letters-manage': 'urge/collectionLetter/statis',
    },
    idc
  ),
  prefixUrlsObj(
    {
      'fund-serial-list': 'fund/serial/statsAmount',
      'fund-serial-claim': 'fund/alloc/statsAmount',
      'fund-trade-cash': 'cashDep/amountSum',
    },
    finance
  )
);

export default {
  statistic(data, type) {
    if (!urls[type]) return false;
    return request({
      url: `${urls[type]}`,
      method: 'post',
      data,
    });
  },
  checkStatistics(data) {
    if (!data.objectTypeCode) return Promise.resolve();
    return request({
      url: `${review}/item/chargeBuzStatistics`,
      method: 'post',
      data,
      noShowErrorMes: true,
    });
  },
};
