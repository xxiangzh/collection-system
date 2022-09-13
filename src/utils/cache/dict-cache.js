/**
 * 提供数据缓存和防止同时发起相同的请求
 * 相同的路径就可以理解为相同的请求
 */
import sApi from '@/api/select';

// 用于缓存请求状态
const promiseRecord = {};

/**
 * 用来发起需要缓存的请求
 * @param {String} apiUrl
 * @param {Boolean} refresh 可能在某些情况下不能使用缓存必须到后台获取
 */
const getCache = (keyName, refresh = false) => {
  return new Promise((resolve, reject) => {
    const cacheData = sessionStorage.getItem(keyName);
    // console.log(`字典表类型为${keyName}的缓存数据：`, cacheData);
    const requestData = async () => {
      try {
        const { data } = await sApi.dictList({ dictCode: keyName });
        sessionStorage.setItem(keyName, JSON.stringify(data));

        resolve(data);
      } catch (error) {
        reject(error);
      }
    };

    if (cacheData && !refresh) {
      // 如果用户手动修改了 sessionStorage 里的数据可能会出错，应该做下处理
      try {
        resolve(JSON.parse(cacheData));
      } catch (e) {
        requestData();
      }
    } else {
      requestData();
    }
  });
};

/**
 * 防止重复处理
 */
const repeat = (keyName, req, refresh) => {
  // 用请求路径和参数生成标识，完全相同的请求的标识一样，可以使用同一个请求结果
  if (!promiseRecord[keyName]) {
    promiseRecord[keyName] = new Promise((resolve, reject) => {
      req(keyName, refresh)
        .then((value) => {
          promiseRecord[keyName] = null;
          resolve(value);
        })
        .catch((error) => {
          promiseRecord[keyName] = null;
          reject(error);
        });
    });
  }

  return promiseRecord[keyName];
};

/**
 * 返回请求的函数
 * @param {String} apiUrl
 * @param {Object} options 配置项
 */
const getDictData = (keyName, option) => {
  const options = {
    cache: true,
    repeat: true,
    refresh: false,
    ...option,
  };

  // 只需要缓存
  if (options.cache && !options.repeat) {
    return getCache(keyName, options.refresh);
  }

  if (options.cache && options.repeat) {
    return repeat(keyName, getCache, options.refresh);
  }
};

export default getDictData;
