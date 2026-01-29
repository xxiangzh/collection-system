/*
 * @Author: liying
 * @Date: 2021-07-09 11:38
 * @Last Modified by: ChenJing
 * @Last Modified time: 2021-07-21 15:13:43
 * @Description: 上传下载文件接口
 */
import request from 'configs/fetch';
import baseUrl, { service } from 'configs/baseUrl';
import { prefixUrlsObj } from '@/utils/util';

const { base, idc, review, finance } = service;

const uploadUrls = Object.assign(
  prefixUrlsObj(
    {
      'config-basic-config': 'fee/product/upload',
      'receivable-meter-house': 'meter/house/reading/import',
      'receivable-detail-basic': 'receivable/import/initial',
      'receivable-adjust': 'receivable/adjust/upload',
      'penal-batch-adjust': 'penal/batchadjustbyimport',
      'customer-collection': 'receivable/import/initial',
      'reward-detail-pm': 'clear-debts-detail/addpmbyimport',
      'reward-detail-costDeduct': 'clear-debts-detail/costDeductImport',
      'defendant-detail': 'clear-defendant-detail/addbyimport',
      'receivable-meter-share': 'meter/share/reading/import',
      'charge-collection-sign': 'chr/collectioncontract/import/offlineBankContract',
      'charge-collection-manage': 'chr/collection/import/offlineBankCollection',
      'contract-manage': 'contract/multi/importMissPreviewLine',
      'charge-collection-sign-bank': 'chr/collectioncontract/import/bankContract',
      'advance-import': '/receivable/import/advanceinitial',
      'share-rule': 'shareRule/importShareRule',
      'charge-sporadic-deposit': 'chr/charge/importChargeOdd',
      'contract-multi': 'contract/multi/importContract',
      'config-basic-category': 'fee/category/import',
      'config-basic-product': 'fee/product/import',
      'config-sporadic-valuation': 'cal/fee/odd/rule/import',
      'config-sporadic-valuation-assign': 'cal/fee/odd/rule/importProjectAssign',
      'config-basic-link': 'fee/product/relation/import',
      'receivable-meter-share-reading': 'meter/share/reading/importShareMeter',
    },
    base
  ),
  prefixUrlsObj(
    {
      'sms-blacklist': 'urge/smsexclude/import',
    },
    idc
  ),
  prefixUrlsObj(
    {
      'fund-serial-list': 'fund/serial/init/importTemplate',
      'fund-config-merchant': 'fund/merchant/config/importTemplate',
    },
    finance
  )
);

const exportUrls = Object.assign(
  prefixUrlsObj(
    {
      'config-basic-config': 'fee/product/export/excel',
      'config-receivable-date': 'receivable/config/export/excel',
      'receivable-meter-house': 'meter/house/reading/export/excel',
      'receivable-detail': 'receivable/export', // 应收明细导出
      'share-rule': 'shareRule/export/excel',
      'falsify-detail': 'penal/export/excel', // TODO:暂无此接口，待后端提供
      'receivable-share-detail': 'shareMonth/export/excel',
      'charge-collection-sign': 'chr/collectioncontract/export/excel',
      'charge-parking': 'chr/charge/export/excel/park',
      'charge-detail': 'chr/charge/export/excel',
      'charge-collection-manage': 'chr/charge/exportCollection',
      'reward-detail': 'clear-debts-detail/detailexport',
      'reward-detail-all-project': 'clear-debts-detail/detailExportTenant',
      'reward-detail-pm': 'clear-debts-detail/pmexport',
      'reward-detail-waitEntry': 'clear-debts-detail/waitEntryExport',
      'deduct-export': 'penal/deductexport',
      'charge-monthclose': 'chr/monthclose/export',
      'charge-collection-operation': 'chr/collection/manual/offlineBank',
      'config-basic-link': 'fee/product/relation/export',
      'receivable-check': 'receivable/error/export',
      'config-charge-set': 'config/charge/config/exportList',
      'config-charge-schedule': 'config/charge/bill/exportList',
      'config-payment-methods': 'config/charge/org/custom/exportList',
      'config-collection-org': 'config/collection/config/exportCollectionContractList',
      'receivable-status': 'monitor/export',
      'receivable-adjust': 'receivable/adjust/export/records',
      'receivable-meter-share-reading': 'meter/share/reading/exportMeterReadingNoRec',
      'charge-sporadic-collect': 'chr/charge/listOdd/export',
      'config-serial-sharing': 'serial/sharingConfigExport',
      'charge-serial-sharing-detail': 'serial/sharingExport',
      'config-basic-product': 'fee/product/export',
      'charge-refund-management': 'chr/charge/exportRefund',
      'charge-sporadic-refund': 'chr/charge/exportOddRefund',
      'charge-annual-payment-record': 'actRecord/export',
      'energy-give-alarm': 'engy/reading/export',
      'charge-serial-sharing-detail-records': 'serial/sharingWithdrawExport',
      'approve-reduction': 'flw/reduceSerial/export',
      'share-rule-export-related-meter': 'shareRule/exportRelatedMeter',
      'share-rule-export-related-obj': 'shareRule/exportRelatedObj',
      'receivable-share-detail-export-obj': 'shareMonth/export/objExcel',
    },
    base
  ),
  prefixUrlsObj(
    {
      'collection-reduction': 'urge/reduceRule/export/excel',
      'collection-strategy': 'urge/collectionRule/export/excel',
      'letters-manage': 'urge/collectionLetter/export/excel',
      'sms-combination': 'urge/smsCombine/export/excel',
      'letters-manage-export-address': 'urge/collectionLetter/exportAddress',
      'customer-collection': 'urge/sms/export/excel',
    },
    idc
  ),
  prefixUrlsObj(
    {
      'approve-manage': 'item/export',
    },
    review
  ),
  prefixUrlsObj(
    {
      'fund-serial-list': 'fund/serial/export',
      'fund-serial-alloc-detail': 'claim/alloc/detail/export',
      'fund-serial-alloc-detail-batch': 'claim/alloc/detail/exportBatch',
      'fund-serial-alloc-detail-sum': 'claim/alloc/detail/exportSum',
      'fund-serial-claim': 'fund/alloc/export',
      'fund-trade-batch': 'recon/batch/init/batchExport',
      'fund-trade-result-detail': 'recon/detail/export',
      'fund-trade-result-error-preview': 'recon/batch/errorCollectExport',
      'fund-trade-result-error-detail': 'recon/batch/errorCollectExport',
      'fund-config-merchant': 'fund/merchant/config/exportList',
      'fund-trade-cash': 'cashDep/export',
      'fund-serial-check': 'serialCheck/export',
    },
    finance
  )
);

const exportTemplateUrls = Object.assign(
  prefixUrlsObj(
    {
      'config-basic-config': 'fee/product/export/template',
      'receivable-meter-house': 'meter/house/reading/export/template',
      'receivable-detail-basic': 'receivable/export/initial/template', // 应收总览初始化模板下载
      'receivable-adjust': 'receivable/adjust/export/template',
      'customer-collection': 'receivable/export/initial/template',
      'reward-detail': 'clear-debts-detail/templateforpm',
      'reward-detail-costDeduct': 'clear-debts-detail/costDeductTemplate',
      'defendant-detail': 'clear-defendant-detail/template',
      'receivable-meter-share': 'meter/share/reading/export/template',
      'charge-collection-sign': 'chr/collectioncontract/export/offlineBankContractTemplate',
      'contract-manage': 'contract/multi/exportMissPreviewLine',
      'charge-collection-sign-bank': 'chr/collectioncontract/export/bankContractTemplate',
      'advance-download': '/receivable/export/initial/advancetemplate',
      'share-rule': 'shareRule/exportShareRule',
      'charge-sporadic-deposit': 'chr/charge/exportChargeOddTemplate',
      'contract-multi': 'contract/multi/exportContract',
      'config-basic-category': 'fee/category/downloadTemplate',
      'config-basic-product': 'fee/product/downloadTemplate',
      'config-sporadic-valuation': 'cal/fee/odd/rule/downloadTemplate',
      'config-sporadic-valuation-assign': 'cal/fee/odd/rule/downloadAssignTemplate',
      'config-basic-link': 'fee/product/relation/downloadTemplate',
      'receivable-meter-share-reading': 'meter/share/reading/exportShareMeter',
    },
    base
  ),
  prefixUrlsObj(
    {
      'sms-blacklist': '/urge/smsexclude/template',
    },
    idc
  ),
  prefixUrlsObj(
    {
      'fund-serial-list': 'fund/serial/init/exportTemplate',
      'fund-config-merchant': 'fund/merchant/config/exportTemplate',
    },
    finance
  )
);

export const fileUrl = `${baseUrl}${service.file}/oss/file/upload`;
export const fileWithInfoUrl = `${baseUrl}${service.file}/oss/file/uploadWithFileInfo`;
export default {
  upload(data, type, configParams = {}) {
    return request({
      url: `${uploadUrls[type]}`,
      method: 'post',
      data,
      dataType: 'formData',
      responseType: 'blob',
      ...configParams,
    });
  },
  export(data, type, configParams = {}) {
    return request({
      url: `${exportUrls[type]}`,
      method: 'post',
      data,
      responseType: 'blob',
      ...configParams,
    });
  },
  exportTemplate(data, type, configParams = {}) {
    return request({
      url: `${exportTemplateUrls[type]}`,
      method: 'post',
      data,
      responseType: 'blob',
      ...configParams,
    });
  },
};
