import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { idc } = service;

const urls = {
  assignedProjects: 'urge/reduceRule/getAssignedProjects',
  distribute: 'urge/reduceRule/assign',
  modifyLogs: 'urge/reduceRule/log/modify',
  switchLogs: 'urge/reduceRule/log/enable',
  assignLogs: 'urge/reduceRule/log/assign',
  getAssignedHouses: 'urge/reduceRule/getAssignedHouses',
  getNoAssignHouses: 'urge/reduceRule/getNoAssignHouses',
  assignHouse: 'urge/reduceRule/assignHouse',
};

export default {
  baseApi(data, type) {
    return request({
      url: `${idc}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
