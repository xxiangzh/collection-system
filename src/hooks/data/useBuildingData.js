/*
 * @Author: LenGxin
 * @Date: 2021-07-22 09:21:30
 * @Last Modified by: LenGxin
 * @Last Modified time: 2021-07-22 09:23:48
 * @Description: 楼栋单元列表数据统一处理
 */

import store from '@/store';

export function useBuilding(params = {}, refresh = false) {
  const storeData = store.state.selects.buildingList;
  return new Promise(async (resolve, reject) => {
    // store有该项数据，且不需要重新请求
    if (Object.keys(storeData).length > 0 && !refresh) {
      resolve(storeData);
      return false;
    }
    await store.dispatch(`selects/getBuildingData`, params);
    try {
      const data = await store.state.selects.buildingList;
      resolve(data);
    } catch (error) {
      console.log('hooks 楼栋单元列表请求错误：', error);
      reject(error);
    }
  });
}
