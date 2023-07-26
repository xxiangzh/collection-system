/*
 * @Author: LenGxin
 * @Date: 2021-07-21 15:17:56
 * @Last Modified by: LenGxin
 * @Last Modified time: 2021-07-22 09:38:49
 * @Description: 字典表数据统一处理
 */
import store from '@/store';
import router from '@/router';
import dictConfig from '@/enums/dictionaryEnum.js';

/**
 * @name useDictionary 使用字典表数据
 * @param {String} dictCode 字典类型
 * @param {String} commitType commit类型
 * @param {Object} options 选择性参数
 * @param {Array} exceptValueArr 需要排除的key值（即code值）集合
 * @param {Array} isAuth 是否需要权限控制
 */
export async function useDictionary(dictCode, exceptValueArr = [], params) {
  return new Promise(async (resolve, reject) => {
    await store.dispatch(`dictionary/getDictEnums`, dictCode);
    const isLocalhost = import.meta.env.VITE_MODE_API_KEY === 'localhost';
    try {
      const state = dictConfig[dictCode]?.state;
      const data = await store.state.dictionary[state];
      exceptValueArr.forEach((i) => delete data[i]);
      if (params?.isAuth && !isLocalhost) {
        const filterData = {};
        const btnArr = store.state.menu?.buttonData?.[router.currentRoute.path]?.button || [];
        Object.keys(data)?.forEach((key) => {
          if (btnArr?.includes(key)) {
            filterData[key] = data[key];
          }
        });
        resolve(filterData);
      } else {
        resolve(data);
      }
    } catch (error) {
      console.log(`hooks 字典表${dictCode}请求错误：`, error);
      reject(error);
    }
  });
}
