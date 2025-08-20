/*
 * @Author: your name
 * @Date: 2021-10-12 09:58:08
 * @LastEditTime: 2022-11-01 16:50:04
 * @LastEditors: caihuijie
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \collection-system\src\enums\dictionaryEnum.js
 */
/**
 *  CHRGTP 收费类别类型
 *  SPTPE	空间类型
 *  CSTUT 用量单位
 *  SETPRD 结算周期
 *  DUESRC 应收来源
 *  SHTYPE 分摊方式
 *  SHBASE 分摊基数类型
 *  CALPMT 计价方式
 *  ACCTTP 账户类型
 *  PAYCHL 支付机构/支付通道
 *  CHRCHL 收费渠道
 *  MNYMTH 资金管理方式
 *  PAYSCH 支付子通道
 *  COLORG 托收机构
 *  CLLTST 托收状态
 *  CCTRST 托收签约状态
 *  PAYSCH 账户类型
 *  CALPRC 计算精度
 *  APPRST 审核状态
 *  CNTRST 合同状态
 *  INDSTR 行业列表
 *  IDCTTP 证件类型
 *  INVCTP 开票类型
 *  RNTTP 租客类型
 *  MTOPTP 反月结类型
 *  ERRRC 异常原因
 *  ERRPM 处理方式
 *  CHBZTP 业务类型
 *  TAXCODE 税收分类编码
 *  TAXPOINT 发票税点
 * CLTCD 催收条件
 * CDOPT 催收条件操作符
 * CNOPT 催收条件连接符
 * CLTBEH 催收行为
 * BHCCPD 催收行为周期
 * PTRSN 条件值
 * OWRS 条件值
 * RERS 条件值
 * LETTP 函件类型
 * UPLOAD 附件类型
 * IDCDTN 减免方式
 * CHRGCG 收费分类
 * BACTTP APP托收签约证件类型
 */
export default {
  CHRGTP: {
    commit: 'SET_PRODUCT_TYPE_ENUMS',
    state: 'productTypeEnums',
    option: {},
  },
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
  RECPERIOD: {
    commit: 'SET_RECPERIOD_ENUMS',
    state: 'recperiodEnums',
    option: {},
  },
  STARTPERIODTYPE: {
    commit: 'SET_STARTPERIODTYPE_ENUMS',
    state: 'startperiodtypeEnums',
    option: {},
  },
  PENALCPERIOD: {
    commit: 'SET_PENALCPERIOD_ENUMS',
    state: 'penalcperiodEnums',
    option: {},
  },
  PENALBASETYPE: {
    commit: 'SET_PENALBASETYPE_ENUMS',
    state: 'penalbasetypeEnums',
    option: {},
  },
  RENALSETTLEPERIOD: {
    commit: 'SET_RENALSETTLEPERIOD_ENUMS',
    state: 'renalsettleperiodEnums',
    option: {
      refresh: true,
    },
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
  CALPMT: {
    commit: 'SET_VALUATION_TYPE_ENUMS',
    state: 'sporadicEnums',
    option: {},
  },
  ACCTTP: {
    commit: 'SET_ACCOUNT_TYPE_ENUMS',
    state: 'accountTypeEnums',
    option: {},
  },
  PAYCHL: {
    commit: 'SET_PAY_CHANNEL_ENUMS',
    state: 'payChannelEnums',
    option: {},
  },
  CHRCHL: {
    commit: 'SET_CHARGE_CHANNEL_ENUMS',
    state: 'chargeChannelEnums',
    option: {},
  },
  MNYMTH: {
    commit: 'SET_FUND_MANAGE_ENUMS',
    state: 'fundManageEnums',
    option: {},
  },
  PAYSCH: {
    commit: 'SET_PAY_SUB_CHANNEL_ENUMS',
    state: 'paySubChannelEnums',
    option: {},
  },
  COLORG: {
    commit: 'SET_COLORG_ENUMS',
    state: 'COLORGEnums',
    option: {},
  },
  CLLTST: {
    commit: 'SET_CLLTST_ENUMS',
    state: 'CLLTSTEnums',
    option: {},
  },
  CCTRST: {
    commit: 'SET_CCTRST_ENUMS',
    state: 'CCTRSTEnums',
    option: {},
  },
  PFLTTP: {
    commit: 'SET_PRICE_FLOAT_ENUMS',
    state: 'priceFloatEnums',
    option: {},
  },
  CALPRC: {
    commit: 'SET_PRECISION_ENUMS',
    state: 'pricePrecision',
    option: {},
  },
  APPRST: {
    commit: 'SET_CHECK_STATUS_ENUMS',
    state: 'checkStatusEnums',
    option: {},
  },
  CHBZCD: {
    commit: 'SET_COLLECT_TYPE_ENUMS',
    state: 'collectTypeEnums',
    option: {},
  },
  COFMST: {
    commit: 'SET_CONFIRM_STATUS_ENUMS',
    state: 'confirmStatusEnums',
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
  METTP: {
    commit: 'SET_METER_TYPE',
    state: 'meterType',
    option: {},
  },
  CPLTTP: {
    commit: 'SET_CHARGE_CODE_TYPE',
    state: 'chargeCode',
    option: {},
  },
  METBUS: {
    commit: 'SET_METER_BUSINSS_TYPE',
    state: 'meterBusinessType',
    option: {},
  },
  RNTTP: {
    commit: 'SET_TENANT_TYPE',
    state: 'tenantType',
    option: {},
  },
  MTOPTP: {
    commit: 'SET_MTOPTP_TYPE',
    state: 'antiMonthCloseType',
    option: {},
  },
  ODPCUT: {
    commit: 'SET_ODPCUT_TYPE',
    state: 'sporadicUnit',
    option: {},
  },
  ERRRC: {
    commit: 'SET_ERRRC_TYPE',
    state: 'checkErrorReason',
    option: {},
  },
  ERRPM: {
    commit: 'SET_ERRPM_TYPE',
    state: 'checkHandleWay',
    option: {},
  },
  RFDTP: {
    commit: 'SET_RFDTP_TYPE',
    state: 'refundType',
    option: {},
  },
  CHBZTP: {
    commit: 'SET_CHBZTP_TYPE',
    state: 'businessType',
    option: {},
  },
  ORGSRC: {
    commit: 'SET_ORGSRC_TYPE',
    state: 'orgsrcEnums',
    option: {},
  },
  PAYWAY: {
    commit: 'SET_PAYWAY_TYPE',
    state: 'paywayEnums',
    option: {},
  },
  PKBZCD: {
    commit: 'SET_PKBZCD_TYPE',
    state: 'businessCodeEnums',
    option: {},
  },
  RFDWY: {
    commit: 'SET_RFDWY_TYPE',
    state: 'refundWayEnums',
    option: {},
  },
  TAXPOINT: {
    commit: 'SET_TAXPOINT_ENUMS',
    state: 'taxpointEnums',
    option: {},
  },
  TAXCODE: {
    commit: 'SET_TAXCODE_ENUMS',
    state: 'taxcodeEnums',
    option: {},
  },
  APLSCP: {
    commit: 'SET_APLSCP_ENUMS',
    state: 'scoreEnums',
    option: {},
  },
  MTHOPT: {
    commit: 'SET_MTHOPT_ENUMS',
    state: 'monthRuleEnums',
    option: {},
  },
  PRDOPT: {
    commit: 'SET_PRDOPT_ENUMS',
    state: 'productRuleEnums',
    option: {},
  },
  PNLOPT: {
    commit: 'SET_PNLOPT_ENUMS',
    state: 'penalRuleEnums',
    option: {},
  },
  PRECISION: {
    commit: 'SET_PRECISION_ENUMS',
    state: 'precisionEnums',
    option: {},
  },
  MONEYUNIT: {
    commit: 'SET_MONEYUNIT_ENUMS',
    state: 'moneyunitEnums',
    option: {},
  },
  CLTCD: {
    commit: 'SET_COLLECT_CONDITION',
    state: 'collectCondition',
    option: {},
  },
  CDOPT: {
    commit: 'SET_COMPARE_CONDITION',
    state: 'compareCondition',
    option: {},
  },
  CNOPT: {
    commit: 'SET_CONNECT_CONDITION',
    state: 'connectCondition',
    option: {},
  },
  CLTBEH: {
    commit: 'SET_COLLECT_BEHAVIOR',
    state: 'collectBehavior',
    option: {},
  },
  BHCCPD: {
    commit: 'SET_COLLECT_CONDITION',
    state: 'collectCondition',
    option: {},
  },
  PTRSN: {
    commit: 'SET_PROPERTY_CONDITION',
    state: 'propertyCondition',
    option: {},
  },
  OWRS: {
    commit: 'SET_OWNER_CONDITION',
    state: 'ownerCondition',
    option: {},
  },
  RERS: {
    commit: 'SET_LAND_CONDITION',
    state: 'landCondition',
    option: {},
  },
  LETTP: {
    commit: 'SET_LETTP_TYPE',
    state: 'letterType',
    option: {},
  },
  UPLOAD: {
    commit: 'SET_UPLOAD_TYPE',
    state: 'fileType',
    option: {},
  },
  CHRGCG: {
    commit: 'SET_CATEGORY_TYPE',
    state: 'chargeType',
    option: {},
  },
  IDCDTN: {
    commit: 'SET_REDUCT_TYPE',
    state: 'reductType',
    option: {},
  },
  PRJST: {
    commit: 'SET_PROJECT_STATE_TYPE',
    state: 'projectStateType',
    option: {},
  },
  BACTTP: {
    commit: 'SET_CERT_TYPE',
    state: 'certType',
    option: {},
  },
};
