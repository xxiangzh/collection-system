import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  applyProjectList: 'clear-reward-project/projectidlistbyid',
  applyProject: 'clear-reward-project/assignbyid',
  getRewardObj: 'clear-reward-person-detail/bonusratiobyid',
  getRewardType: 'clear-reward-person-detail/getbonustype',
  savebonus: 'clear-reward-person-detail/savebonus',
  updateStatus: 'clear/config/updateStatus ',
};

export default {
  baseApi(data, type, configParams = {}) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
      ...configParams,
    });
  },
};
