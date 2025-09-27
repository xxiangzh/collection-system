/*
 * @Author: LenGxin
 * @Date: 2021-08-04 11:53:25
 * @Last Modified by: LenGxin
 * @Last Modified time: 2021-08-13 10:07:00
 * @Description: 启用禁用、注销、上下线等改变状态的模块
 */

import request from 'configs/fetch';
import { service } from 'configs/baseUrl';
import { prefixUrlsObj } from '@/utils/util';

const { base, idc, finance } = service;

const urls = Object.assign(
  prefixUrlsObj(
    {
      'collection-reduction': 'urge/reduceRule/enable',
      'collection-strategy': 'urge/collectionRule/enable',
      'sms-combination': 'urge/smsCombine/enable',
    },
    idc
  ),
  prefixUrlsObj(
    {
      'config-charge-monthclose': 'config/charge/monthclose/enable',
      'config-charge-withdraw-job': 'config/withdrawJobSaveOrUpdate',
      'debt-reward-reward-setting': 'clear/config/updateStatus',
    },
    base
  ),
  prefixUrlsObj(
    {
      'fund-config-funds': 'fund-verify-config/switch',
      'fund-config-trades': 'trade-recon-config/switch',
      'fund-config-merchant': 'fund/merchant/config/enabledUpdate',
    },
    finance
  )
);

export default {
  enable(data, type) {
    return request({
      url: `${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
