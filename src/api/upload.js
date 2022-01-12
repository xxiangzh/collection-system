/*
 * @Author: liying
 * @Date: 2021-07-09 11:38
 * @Last Modified by: ChenJing
 * @Last Modified time: 2021-07-21 15:13:43
 * @Description: 上传下载文件接口
 */
import request from 'configs/fetch';
import baseUrl, { service } from 'configs/baseUrl';

const { base } = service;

const uploadUrls = {
  'config-basic-config': 'fee/product/upload',
  'receivable-meter-house': 'meter/house/reading/import',
};

const exportUrls = {
  'config-basic-config': 'fee/product/export/excel',
  'config-receivable-date': 'receivable/config/export/excel',
  'receivable-meter-house': 'meter/house/reading/export/excel',
  'receivable-detail': 'receivable/export/excel',
  'share-rule': 'shareRule/export/excel',
  'falsify-detail': 'penal/export/excel', // TODO:暂无此接口，待后端提供
  'receivable-share-detail': 'shareMonth/export/excel',
};

const exportTemplateUrls = {
  'config-basic-config': 'fee/product/export/template',
  'receivable-meter-house': 'meter/house/reading/export/template',
};

export const fileUrl = `${baseUrl}${service.file}/oss/file/upload`;
export default {
  upload(data, type) {
    return request({
      url: `${base}/${uploadUrls[type]}`,
      method: 'post',
      data,
      dataType: 'formData',
    });
  },
  export(data, type) {
    return request({
      url: `${base}/${exportUrls[type]}`,
      method: 'post',
      data,
      responseType: 'blob',
    });
  },
  exportTemplate(data, type) {
    return request({
      url: `${base}/${exportTemplateUrls[type]}`,
      method: 'post',
      data,
      responseType: 'blob',
    });
  },
};
