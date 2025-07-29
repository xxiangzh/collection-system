import request from 'configs/fetch';
import { service } from 'configs/baseUrl';
import { prefixUrlsObj } from '@/utils/util';

const { base, idc, finance } = service;

const urls = Object.assign(
  prefixUrlsObj(
    {
      'charge-collection-sign': 'chr/collectioncontract/logs',
      'charge-advance-flow': 'chr/charge/logs',
      'share-rule': 'shareRule/operationlog',
      'charge-monthclose': 'chr/monthclose/logs',
      'charge-logs': 'chr/charge/logs',
      'charge-detail': 'chr/charge/getChargeDetails', // 收款流水明细（非日志）
      'charge-cash-detail': 'chr/charge/getChargeDetails ', // 收款流水明细（非日志）
      'view-charge-odd-detail': 'chr/charge/getOddDetails', // 查看零星收款收费详情（非日志）
      'penal-log': 'penal/log', // 违约金日志
      'penal-detail': 'penal/amount/detail', // 违约金明细
      'receivable-payment-notice': 'payment/notice/detailed/list', // 收款通知单明细
      'receivable-check': 'receivable/error/process/list', // 应收校验日志
      'get-refund-details': 'chr/charge/getRefundDetails',
      'reward-detail-revoke': 'clear-debts-detail/revokelog', // 分润明细作废日志
      'defendant-detail': 'clear-defendant-detail/log', // 涉诉客户日志
      'debt-reward-reward-setting': 'clear/config/log', // 分润设置日志
      'monthclose-history-version': 'config/charge/monthclose/historyVersion',
      'config-serial-sharing-bail': 'serial/sharingBailPage',
      'config-serial-sharing-bail-detail': 'serial/sharingBailDetailPage',
    },
    base
  ),
  prefixUrlsObj(
    {
      'track-collection-letter': 'urge/collectionLetter/express/track',
    },
    idc
  ),
  prefixUrlsObj(
    {
      'fund-config-merchant': 'fund/merchant/config/log',
    },
    finance
  )
);

export default {
  logs(data, type) {
    return request({
      url: `${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
