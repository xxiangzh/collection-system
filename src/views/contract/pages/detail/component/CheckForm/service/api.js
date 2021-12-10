import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { base, core } = service;

const urls = {
  'get-multi-no': 'contract/multi/getNo',
  'get-rent-no': 'contract/rent/getNo',
  partaDetails: 'org/project/details',
  employeeList: 'org/employee/list',
  publicareaList: 'spc/publicarea/list',
  managehouseList: 'spc/managehouse/list',
  planhouseList: 'spc/planhouse/list',
  deleteByContractId: 'contract/common/deleteByContractId',
  deleteByPreviewId: 'contract/common/deleteByPreviewId',
  deleteItemId: 'contract/common/deleteItemId',
  getOwnerName: 'psn/owner/getBySpace',
  checkItems: 'contract/common/checkItems',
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
  baseApi(data, type) {
    return request({
      url: `${base}/${urls[type]}`,
      method: 'post',
      data,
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
