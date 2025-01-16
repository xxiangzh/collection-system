import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base, core } = service;

const urls = {
  'get-multi-no': 'contract/multi/getNo',
  'get-rent-no': 'contract/rent/getNo',
  partaDetails: 'org/project/details',
  employeeList: 'org/employee/list',
  publicareaList: 'contract/space/publicarea/list',
  managehouseList: 'contract/space/managehouse/list',
  planhouseList: 'contract/space/planhouse/list',
  deleteByContractId: 'contract/common/deleteByContractId',
  deleteByPreviewId: 'contract/common/deleteByPreviewId',
  deleteItemId: 'contract/common/deleteItemId',
  calPrice: 'contract/common/calContractItemTotalPrice',
  calFeePrice: 'contract/common/calContractPreviewLineTotalPrice',
  feeUpdate: 'contract/common/preview/update',
  addChild: 'fee/product/save',
  submit: 'contract/check/submit',
};

export default {
  fileUploadUrl(data) {
    const { file } = data;
    const formData = new FormData();
    formData.append('file', file);

    return request({
      url: `${service.file}/oss/file/upload`,
      method: 'post',
      formData,
      dataType: 'formData',
      responseType: 'blob',
    });
  },
  baseApi(data, type, configParams = {}) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
      ...configParams,
    });
  },
  coreApi(data, type) {
    return request({
      url: `${core}/${urls[type]}`,
      method: 'post',
      data,
    });
  },
};
