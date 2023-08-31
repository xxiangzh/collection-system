import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  revoke: 'clear-debts-detail/revoke', // 作废
  revokecancel: 'clear-debts-detail/revokecancel', // 取消作废
  getbonustype: 'clear-reward-person-detail/getbonustype', // 获取分润方案奖励对象
  depositmanually: 'clear-debts-detail/depositmanually', // 手动划拨
};

export default {
  baseApi(data, type) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
