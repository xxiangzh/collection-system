/*
 * @Author: LenGxin
 * @Date: 2021-07-07 10:31:55
 * @Last Modified by: LenGxin
 * @Last Modified time: 2021-07-22 15:27:44
 * @Description: 新增保存模块接口
 */
import request from 'configs/fetch';
import { service } from 'configs/baseUrl';
import { prefixUrlsObj } from '@/utils/util';

const { base, idc, finance } = service;

const urls = Object.assign(
  prefixUrlsObj(
    {
      'config-basic-config': 'fee/category/save',
      'config-receivable-date': 'receivable/config/save',
      'share-rule': 'shareRule/save',
      'config-collection-org': 'config/collection/config/save',
      'config-collection-merchant': 'config/collection/config/save',
      'config-charge-set': 'config/charge/config/save',
      'config-sporadic-config-category': 'fee/category/save',
      'config-sporadic-config-product': 'cal/fee/odd/product/save',
      'config-sporadic-valuation': 'cal/fee/odd/rule/save',
      'config-charge-account': 'config/charge/account/save',
      'config-charge-code': 'config/charge/code/save',
      'config-charge-monthclose': 'config/charge/monthclose/save',
      'charge-receipt-seal': 'chr/receipt/seal/save',
      'config-receivable-template': 'tpl/add',
      'config-news-push': 'noticePolicy/add',
      'charge-collection-sign': 'chr/collectioncontract/sign',
      'config-penalty': 'penalConfig/save',
      'config-payment-methods': 'config/charge/org/custom/save',
      'receivable-meter-house': 'meter/house/reading/save',
      'config-charge-schedule': 'config/charge/bill/save',
      'defendant-detail': 'clear-defendant-detail/add',
      'debt-reward-reward-setting': 'clear/config/save',
      'config-charge-withdraw-job': 'config/withdrawJobSaveOrUpdate',
    },
    base
  ),
  prefixUrlsObj(
    {
      'collection-reduction': 'urge/reduceRule/save',
      'collection-strategy': 'urge/collectionRule/save',
      'customer-collection': 'urge/receivableObject/collection/sms/send',
      'sms-combination': 'urge/smsCombine/save',
      'sms-blacklist': 'urge/smsexclude/add',
    },
    idc
  ),
  prefixUrlsObj(
    {
      'fund-config-funds': 'fund-verify-config/save',
      'fund-config-trades': 'trade-recon-config/save',
      'fund-config-merchant': 'fund/merchant/config/save',
      'fund-trade-cash': 'cashDep/save',
    },
    finance
  )
);

export default {
  save(data, type, configParams = {}) {
    return request({
      url: `${urls[type]}`,
      method: 'post',
      data,
      ...configParams,
    });
  },
};
