import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base } = service;

const urls = {
  detail: 'flw/reduceSerial/details',
  isCanApproval: 'flw/reduceSerial/isCanApproval',
  flowApproval: 'flw/reduceSerial/flowApproval',
  oppApproval: 'flw/reduceSerial/oppApproval',
  refreshArrearsFlag: 'flw/reduceSerial/refreshArrearsFlag',
  flowApprovalVerify: 'flw/reduceSerial/flowApprovalVerify',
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
