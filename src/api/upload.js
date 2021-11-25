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
  'charge-type': 'fee/product/upload',
  'receivable-meter': 'meter/reading/upload',
};

const exportUrls = {
  'charge-type': 'fee/product/export/excel',
  'receivable-meter': 'meter/reading/export/excel',
  'receivable-config': 'receivable/config/export/excel',
  'receivable-detail': 'receivable/export/excel',
  'share-way': 'shareRule/export/excel',
  'receivable-share-detail': 'share/export/excel',
};

const exportTemplateUrls = {
  'charge-type': 'fee/product/export/template',
  'receivable-meter': 'meter/reading/export/template',
};

export const fileUrl = `${baseUrl}${service.file}/oss/file/upload`;
export default {
  upload(data, type) {
    return request({
      url: `${base}/${uploadUrls[type]}`,
      method: 'post',
      data,
      dataType: 'formData',
      responseType: 'blob',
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
