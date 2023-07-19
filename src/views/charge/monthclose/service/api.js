import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  enable: 'chr/monthclose/enable',
  disable: 'chr/monthclose/disable',
  monthCloseProjectList: 'chr/monthclose/projectList',
  projectEnable: 'chr/monthclose/projectEnable',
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
