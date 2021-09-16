/**
 *  SPTPE	空间类型
 *  CSTUT 用量单位
 *  SETPRD 结算周期
 *  DUESRC 应收来源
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
};
