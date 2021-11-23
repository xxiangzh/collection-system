/**
 *  SPTPE	空间类型
 *  CSTUT 用量单位
 *  SETPRD 结算周期
 *  DUESRC 应收来源
 *  SHTYPE 分摊方式
 *  SHBASE 分摊基数类型
 *  APPRST 审核状态
 *  CNTRST 合同状态
 *  INDSTR 行业列表
 *  IDCTTP 证件类型
 *  INVCTP 开票类型
 */
export default {
  SPTPE: {
    commit: 'SET_SPACE_TYPE_ENUMS',
    state: 'spaceTypeEnums',
    option: {},
  },
  CSTUT: {
    commit: 'SET_UNIT_ENUMS',
    state: 'unitEnums',
    option: {},
  },
  SETPRD: {
    commit: 'SET_PERIOD_ENUMS',
    state: 'periodEnums',
    option: {},
  },
  DUESRC: {
    commit: 'SET_SOURCE_ENUMS',
    state: 'sourceEnums',
    option: {},
  },
  SHTYPE: {
    commit: 'SET_SHARE_WAY_ENUMS',
    state: 'sharewayEnums',
    option: {},
  },
  SHBASE: {
    commit: 'SET_SHARE_TYPE_ENUMS',
    state: 'sharetypeEnums',
    option: {},
  },
  APPRST: {
    commit: 'SET_CHECK_STATUS_ENUMS',
    state: 'checkStatusEnums',
    option: {},
  },
  CNTRST: {
    commit: 'SET_CONTRACT_STATUS_ENUMS',
    state: 'contractStatusEnums',
    option: {},
  },
  INDSTR: {
    commit: 'SET_INDUSTRY_ENUMS',
    state: 'industryEnums',
    option: {},
  },
  IDCTTP: {
    commit: 'SET_CERTIFY_TYPE',
    state: 'certifyType',
    option: {},
  },
  INVCTP: {
    commit: 'SET_INVOICE_TYPE',
    state: 'invoiceType',
    option: {},
  },
};
