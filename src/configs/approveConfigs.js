/* eslint-disable no-template-curly-in-string */

const messageData = {};

const headersData = {
  SHARE_RULE_UPDATE: [{ fieldName: 'approveObjectId', textPath: 'data.shareRuleId' }],
  HOUSE_METER_READING_UPDATEV2: [{ fieldName: 'approveObjectId', textPath: 'data.dataItemList[].meterReadingId' }],
  HOUSE_METER_READING_UPDATE: [{ fieldName: 'approveObjectId', textPath: 'data.dataItemList[].meterReadingId' }],
  UPDATE_PRODUCT: [{ fieldName: 'approveObjectId', textPath: 'data.id' }],
  ADD_PRODUCT_RELATION: [{ fieldName: 'approveObjectId', textPath: 'data.productList[].id' }],
  UPDATE_PRODUCT_RELATION: [{ fieldName: 'approveObjectId', textPath: 'data.productList[].id' }],
  INVALID_NORMAL_CHARGE: [{ fieldName: 'approveObjectId', textPath: 'data.serialNo' }],
  INVALID_PARK_CHARGE: [{ fieldName: 'approveObjectId', textPath: 'data.serialNo' }],
  INVALID_ODD_CHARGE: [{ fieldName: 'approveObjectId', textPath: 'data.serialNo' }],
};

export default {
  messageData,
  headersData,
};
