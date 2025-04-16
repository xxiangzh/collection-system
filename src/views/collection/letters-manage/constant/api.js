import request from 'configs/fetch';
import { service } from 'configs/baseUrl';

const { idc, config } = service;

const urls = {
  upload: `${idc}/urge/collectionLetter/upload/attach`,
  batchUpload: `${idc}/urge/collectionLetter/upload/attach/batch`,
  printLetters: `${idc}/urge/collectionLetter/print/batch`,
  createOrder: `${idc}/urge/collectionLetter/express/createOrder`,
  queryWaybill: `${idc}/urge/collectionLetter/express/waybill`,
  printWaybill: `${idc}/urge/collectionLetter/print/wayBill/batch`,
  generate: `${idc}/urge/collectionLetter/manual/generate`,
  fileSaveRecord: `${idc}/urge/file/saveRecord`,
  fileListByProject: `${idc}/urge/file/listByProject`,
  getUrl: `${idc}/urge/collectionLetter/getUrl`,
  uploadEvidenceList: `${idc}/urge/collectionLetter/pageForUploadEvidence`,
  uploadEvidenceStatis: `${idc}/urge/collectionLetter/pageForUploadEvidenceStatis`,
  tenement: `${config}/config/adminArea/treeAll`,
  uploadAndCheckAttach: `${idc}/urge/collectionLetter/uploadAndCheckAttach`,
  tryGetUploadQualification: `${idc}/urge/collectionLetter/tryGetUploadQualification`,
  releaseUploadQualification: `${idc}/urge/collectionLetter/releaseUploadQualification`,
  collectionRuleDetails: `${idc}/urge/collectionRule/details`,
  uploadAttachDirect: `${idc}/urge/collectionLetter/uploadAttachDirect`,
  regenerate: `${idc}/urge/collectionLetter/regenerate`,
};

export default {
  baseApi(data, type, configParams = {}) {
    return request({
      url: `${urls[type]}`,
      method: 'post',
      data,
      ...configParams,
    });
  },
  get(params, type, configParams = {}) {
    return request({
      url: `${urls[type]}`,
      method: 'get',
      params,
      ...configParams,
    });
  },
  upload(data, type, configParams = {}) {
    return request({
      url: `${urls[type]}`,
      method: 'post',
      data,
      dataType: 'formData',
      responseType: 'json',
      ...configParams,
    });
  },
};
