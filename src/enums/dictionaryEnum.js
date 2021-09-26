/**
 *  SPTPE	空间类型
 *  CSTUT 用量单位
 *  SETPRD 结算周期
 *  DUESRC 应收来源
 *  SHTYPE 分摊方式
 *  SHBASE 分摊基数类型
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
};
