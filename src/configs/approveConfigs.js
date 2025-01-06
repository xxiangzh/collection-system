/* eslint-disable no-template-curly-in-string */

const messageData = {
  SHARE_RULE_SAVE: [{ fieldName: 'objectName', textPath: 'data.shareRuleName' }],
  SHARE_RULE_UPDATE: [{ fieldName: 'objectName', textPath: 'tableRow.shareRuleName' }],
  HOUSE_METER_READING_UPDATEV2: [
    {
      fieldName: 'objectName',
      expression: '${tableRow.productName}-${tableRow.chargeObjectName} ${tableRow.customerName} ${tableRow.productName}',
    },
  ],
  HOUSE_METER_READING_UPDATE: [
    {
      fieldName: 'objectName',
      expression: '${tableRow.productName}-${tableRow.chargeObjectName} ${tableRow.customerName} ${tableRow.productName}',
    },
  ],
  CONTRACT_SUBMIT: [{ fieldName: 'objectName', textPath: 'data.contract.contractName' }],
  CONTRACT_ADD_RENTER: [],
  CONTRACT_MODIFY: [{ fieldName: 'objectName', textPath: 'data.contractName' }],
  ADD_PRODUCT: [{ fieldName: 'objectName', textPath: 'data.name' }],
  UPDATE_PRODUCT: [{ fieldName: 'objectName', textPath: 'tableRow.name' }],
  ADD_PRODUCT_RELATION: [{ fieldName: 'objectName', textPath: 'data.chargeObjects[].chargeObjectNo' }],
  UPDATE_PRODUCT_RELATION: [{ fieldName: 'objectName', textPath: 'data.chargeObjects[].chargeObjectNo' }],
  BASE_ADJUST: [],
  BASE_ADJUST_BY_HOUSE: [],
  BASE_ADJUST_BATCH: [],
  // ADD_NORMAL_CHARGE: [],
  // ADD_ADVANCE: [],
  INVALID_NORMAL_CHARGE: [{ fieldName: 'objectName', textPath: 'data.serialNo' }],
  // ADD_PARK_CHARGE: [],
  INVALID_PARK_CHARGE: [{ fieldName: 'objectName', textPath: 'data.serialNo' }],
  // ADD_ODD_CHARGE: [],
  INVALID_ODD_CHARGE: [{ fieldName: 'objectName', textPath: 'data.serialNo' }],
};

const headersData = {
  SHARE_RULE_UPDATE: [{ fieldName: 'approveObjectId', textPath: 'data.shareRuleId' }],
  HOUSE_METER_READING_UPDATEV2: [
    { fieldName: 'approveObjectId', textPath: 'data.dataItemList[].meterReadingId', alertTextPath: 'data.meterReadingId' },
  ],
  HOUSE_METER_READING_UPDATE: [
    { fieldName: 'approveObjectId', textPath: 'data.dataItemList[].meterReadingId', alertTextPath: 'data.meterReadingId' },
  ],
  CONTRACT_SUBMIT: [{ fieldName: 'approveObjectId', textPath: 'data.contract.contractId' }],
  CONTRACT_MODIFY: [{ fieldName: 'approveObjectId', textPath: 'data.contractId' }],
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
