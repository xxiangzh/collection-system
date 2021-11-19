/*
 * @Author: your name
 * @Date: 2021-10-12 09:58:08
 * @LastEditTime: 2021-11-18 15:00:16
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \collection-system\src\enums\dictionaryEnum.js
 */
/**
 *  SPTPE	空间类型
 *  CSTUT 用量单位
 *  SETPRD 结算周期
 *  DUESRC 应收来源
 *  SHTYPE 分摊方式
 *  SHBASE 分摊基数类型
 *  CALPMT 计价方式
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
  CALPMT: {
    commit: 'SET_VALUATION_TYPE_ENUMS',
    state: 'sporadicEnums',
    option: {},
  },
};
