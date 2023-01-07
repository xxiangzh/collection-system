/*
 * @Author: LenGxin
 * @Date: 2021-07-21 15:17:56
 * @Last Modified by: LenGxin
 * @Last Modified time: 2021-07-22 09:38:49
 * @Description: 字典表数据统一处理
 */
import store from '@/store';
import dictConfig from '@/enums/dictionaryEnum.js';

/**
 * @name useDictionary 使用字典表数据
 * @param {String} dictCode 字典类型
 * @param {String} commitType commit类型
 * @param {Object} options 选择性参数
 * @param {Array} exceptValueArr 需要排除的key值（即code值）集合
 */
export async function useDictionary(dictCode, exceptValueArr = []) {
  return new Promise(async (resolve, reject) => {
    await store.dispatch(`dictionary/getDictEnums`, dictCode);
    try {
      const state = dictConfig[dictCode]?.state;
      const data = await store.state.dictionary[state];
      exceptValueArr.forEach((i) => delete data[i]);
      resolve(data);
    } catch (error) {
      console.log(`hooks 字典表${dictCode}请求错误：`, error);
      reject(error);
    }
  });
}
