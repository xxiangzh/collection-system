/*
 * @Author: LenGxin
 * @Date: 2021-07-07 10:32:28
 * @Last Modified by: ChenJing
 * @Last Modified time: 2021-07-20 15:47:27
 * @Description: 列表模块接口
 */
import request from 'configs/fetch';
import { service } from 'configs/baseUrl';
import { Message } from 'element-ui';
import { prefixUrlsObj } from '@/utils/util';

const { base, idc, review, finance } = service;

const urls = Object.assign(
  prefixUrlsObj(
    {
      'config-basic-config': 'fee/category/page',
      'config-basic-link': 'fee/product/relation/page',
      'config-receivable-date': 'receivable/config/page',
      'receivable-detail': 'receivable/page',
      'receivable-adjust': 'receivable/adjust/page',
      'adjust-record': 'receivable/adjust/log/page',
      'receivable-meter-house': 'meter/house/reading/page',
      'receivable-meter-share': 'meter/share/reading/page',
      'receivable-check': 'receivable/error/page',
      'receivable-arrearage': 'arrears/page',
      'receivable-detail-basic': 'receivable/overview/normal/page',
      'share-rule': 'shareRule/page',
      'meter-dialog-list': 'shareRule/getRelatedMeterPage',
      'receivable-share-detail': 'shareMonth/page',
      'falsify-detail': 'penal/page',
      'falsify-record': 'penal/deductlog',
      // 'falsify-customer': 'penal/customerPenalPage',
      'receivable-payment-notice': 'payment/notice/page',
      'config-collection-org': 'config/collection/config/listForProject',
      'config-collection-merchant': 'config/collection/config/listForTenant',
      'config-charge-set': 'config/charge/config/list',
      'config-sporadic-config-category': 'fee/category/page',
      'config-sporadic-valuation': 'cal/fee/odd/rule/page',
      'config-charge-account': 'config/charge/account/page',
      'config-penalty': 'penalConfig/page',
      'charge-collection-manage': 'chr/charge/pageCollection',
      'charge-collection-sign': 'chr/collectioncontract/page',
      'contract-check': 'contract/common/page',
      'contract-multi': 'contract/multi/page',
      'contract-rent': 'contract/rent/page',
      'config-charge-code': 'config/charge/code/page',
      'charge-advance-flow': 'chr/charge/pageAdvance',
      'charge-advance-deductionFlow': 'chr/charge/pageAdvanceDeduct',
      'charge-advance-rule': 'chr/advancerule/list',
      'charge-monthclose': 'chr/monthclose/page',
      'config-charge-monthclose': 'config/charge/monthclose/list',
      'charge-detail': 'chr/charge/page',
      'charge-parking': 'chr/charge/pagePark',
      'charge-receipt-seal': 'chr/receipt/seal/page',
      'charge-receipt-list': 'chr/receipt/page',
      'charge-receipt-invoice': 'chr/invoice/page',
      'charge-sporadic-collect': 'chr/charge/pageOdd',
      'charge-sporadic-deposit': 'chr/charge/pageOddDeposit',
      'charge-sporadic-refund': 'chr/charge/pageOddRefund',
      'charge-sporadic-collect-migration': 'chr/charge/pageOdd',
      'charge-refund-management': 'chr/charge/pageRefund',
      'config-receivable-template': 'tpl/queryPage',
      'config-news-push': 'noticePolicy/queryPage',
      'config-news-push-disable': 'noticePolicy/queryPage',
      'receivable-detail-multi': 'contract/common/overView2/contractOverViewPages',
      'payment-methods': 'config/charge/org/custom/page',
      'config-charge-schedule': 'config/charge/bill/page',
      'reward-detail': 'clear-debts-detail/page',
      'defendant-detail': 'clear-defendant-detail/page',
      'debt-reward-reward-setting': 'clear/config/page',
      'charge-data-check-result': 'dataCheckLog/page',
      'receivable-status': 'monitor/page',
      'config-receivable-template-logo': 'config/logo/list',
      'energy-give-alarm': 'engy/reading/page',
      'config-receivable-template-logo-tenant': 'config/logo/relation/list',
      'config-serial-sharing': 'serial/sharingConfigPage',
      'charge-serial-sharing-detail': 'serial/sharingPage',
      'charge-annual-payment-record': 'actRecord/page',
      'charge-serial-sharing-detail-records': 'serial/sharingWithdrawPage',
      'config-charge-withdraw-job': 'config/withdrawJobList',
      'approve-reduction': 'flw/reduceSerial/page',
    },
    base
  ),
  prefixUrlsObj(
    {
      'collection-reduction': 'urge/reduceRule/page',
      'collection-strategy': 'urge/collectionRule/page',
      'customer-collection': 'urge/receivableObject/load',
      'letters-manage': 'urge/collectionLetter/page',
      'sms-combination': 'urge/smsCombine/page',
      'sms-blacklist': 'urge/smsexclude/get',
    },
    idc
  ),
  prefixUrlsObj(
    {
      'approve-manage': '/item/page',
    },
    review
  ),
  prefixUrlsObj(
    {
      'fund-config-funds': 'fund-verify-config/page',
      'fund-serial-list': 'fund/serial/page',
      'fund-serial-claim': 'fund/alloc/page',
      'fund-config-trades': 'trade-recon-config/page',
      'fund-trade-batch': 'recon/batch/init/batchPage',
      'fund-trade-result-result': 'recon/batch/page',
      'fund-trade-result-detail': 'recon/detail/page',
      'fund-config-merchant': 'fund/merchant/config/page',
      'fund-trade-cash': 'cashDep/page',
      'fund-serial-check': 'serialCheck/page',
    },
    finance
  )
);

const needProjectIdTypeList = [
  'receivable-detail-basic',
  'receivable-detail-multi',
  'receivable-detail',
  'falsify-detail',
  'falsify-record',
  'receivable-meter-house',
  'receivable-meter-share',
  'receivable-share-detail',
  'receivable-check',
  'receivable-adjust',
  'adjust-record',
  'receivable-payment-notice',
  'charge-detail',
  'charge-parking',
  'charge-sporadic-collect',
  'charge-sporadic-deposit',
  'charge-sporadic-refund',
  'charge-sporadic-collect-migration',
  'charge-advance-flow',
  'charge-advance-deductionFlow',
  'charge-advance-rule',
  'charge-refund-management',
  'charge-collection-manage',
  'charge-collection-sign',
  'charge-receipt-list',
  'charge-receipt-invoice',
  'charge-receipt-seal',
  'charge-data-check-result',
  'charge-serial-sharing-detail',
  'charge-serial-sharing-detail-records',
  'contract-multi',
  'contract-rent',
  'config-basic-config',
  'config-basic-link',
  // 'config-sporadic-config-category',
  'config-receivable-date',
  'share-rule',
  'config-penalty',
  'config-news-push',
  // 'config-payment-methods',
  'config-charge-code',
  // 'config-charge-monthclose',
  'config-serial-sharing',
  // 'collection-strategy',
  // 'sms-blacklist',
  'customer-collection',
  'letters-manage',
  // 'debt-reward-reward-setting',
  'reward-detail',
  'defendant-detail',
  'energy-give-alarm',
];
const noMessageTypeList = [
  'receivable-meter-house',
  'receivable-meter-share',
  'receivable-share-detail',
  'contract-multi',
  'contract-rent',
];
const typeRequested = {};

export default {
  pageList(data, type) {
    if (type === 'config-basic-config') {
      data.orderBuzCode = '01,02';
    }

    if (needProjectIdTypeList.includes(type) && !data.projectId) {
      if (typeRequested[type] && !noMessageTypeList.includes(type)) {
        Message.warning('请选择物业项目');
      }
      typeRequested[type] = true;
      throw new Error('请选择物业项目');
    }
    if (type === 'charge-data-check') {
      throw new Error('无需请求');
    }

    return request({
      url: `${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
