/*
 * @Author: LenGxin
 * @Date: 2021-07-07 10:31:55
 * @Last Modified by: LenGxin
 * @Last Modified time: 2021-07-22 15:27:53
 * @Description: 修改模块接口
 */
import request from 'configs/fetch';
import { service } from 'configs/baseUrl';
import { prefixUrlsObj } from '@/utils/util';

const { base, idc, finance } = service;

const urls = Object.assign(
  prefixUrlsObj(
    {
      'config-basic-config': 'fee/category/update',
      'config-receivable-date': 'receivable/config/update',
      'receivable-meter-house': 'meter/house/reading/update',
      'receivable-meter-share': 'meter/share/reading/update',
      'receivable-adjust': 'receivable/adjust/red',
      'receivable-detail': 'receivable/adjust/one',
      'share-rule': 'shareRule/update',
      'falsify-detail': 'penal/reduction',
      'config-charge-set': 'config/charge/config/update',
      // 'config-sporadic-config': 'cal/fee/odd/category/update',
      'config-sporadic-config-category': 'fee/category/update',
      // 'config-sporadic-config-product': 'cal/fee/odd/product/update',
      'config-charge-account': 'config/charge/account/update',
      'charge-collection-sign': 'chr/collectioncontract/update',
      'config-sporadic-valuation': 'cal/fee/odd/rule/update',
      'config-charge-code': 'config/charge/code/update',
      'config-charge-monthclose': 'config/charge/monthclose/update',
      'charge-parking': 'chr/charge/refundPark',
      'charge-receipt-seal': 'chr/receipt/seal/update',
      'charge-sporadic-collect': 'chr/charge/refundOdd',
      'charge-sporadic-deposit': 'chr/charge/refundOdd',
      'charge-sporadic-collect-migration': 'chr/charge/refundOdd',
      'charge-refund-management': 'chr/charge/refund/refundMoney',
      'config-receivable-template': 'tpl/edit',
      'config-news-push-disable': 'noticePolicy/disable',
      'config-news-push': 'noticePolicy/edit',
      'config-penalty': 'penalConfig/update',
      'receivable-check': 'receivable/error/process',
      'config-payment-methods': 'config/charge/org/custom/update',
      'config-charge-schedule': 'config/charge/bill/update',
      'debt-reward-reward-setting': 'clear/config/update',
      'energy-give-alarm': 'engy/reading/update',
      'config-charge-withdraw-job': 'config/withdrawJobSaveOrUpdate',
    },
    base
  ),
  prefixUrlsObj(
    {
      'collection-reduction': 'urge/reduceRule/update',
      'collection-strategy': 'urge/collectionRule/update',
      'letters-manage': 'urge/collectionLetter/update',
      'sms-combination': 'urge/smsCombine/update',
      'sms-blacklist': 'urge/smsexclude/modify',
    },
    idc
  ),
  prefixUrlsObj(
    {
      'fund-config-funds': 'fund-verify-config/update',
      'fund-config-trades': 'trade-recon-config/update',
      'fund-config-merchant': 'fund/merchant/config/update',
      'fund-trade-cash': 'cashDep/update',
    },
    finance
  )
);

export default {
  update(data, type, reqType = 'post', configParams = {}) {
    return request({
      url: `${urls[type]}`,
      method: reqType,
      data,
      ...configParams,
    });
  },
};
