import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { idc } = service;

const urls = {
  noAssignProjects: 'urge/collectionRule/getNoAssignProjects',
  noAssignRooms: 'urge/collectionRule/getNoAssignHouses',
  assignedProjects: 'urge/collectionRule/getAssignedProjects',
  assignedRooms: 'urge/collectionRule/getAssignedHouses',
  distribute: 'urge/collectionRule/assign',
  cancel: 'urge/collectionRule/assign/cancel',
  modifyLogs: 'urge/collectionRule/log/modify',
  switchLogs: 'urge/collectionRule/log/enable',
  assignLogs: 'urge/collectionRule/log/assign',
  ruleSchedule: 'urge/ruleSchedule/page',
  projectDetailPage: 'urge/ruleSchedule/projectDetailPage',
};

export default {
  baseApi(data, type, configParams = {}) {
    return request({
      url: `${idc}/${urls[type]}`,
      method: 'post',
      ...configParams,
      data,
    });
  },
};
