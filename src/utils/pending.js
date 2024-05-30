import axios from 'axios';
import qs from 'qs';

const pending = new Map();

// 数组长度超过 45000 会导致 RangeError: Maximum call stack size exceeded
// 可能出现的场景：催收策略-分配
const stringify = (...rest) => {
  try {
    return qs.stringify(...rest);
  } catch (error) {
    return '';
  }
};

/**
 * 移除请求
 * @param {Object} config
 */
export const removePending = (config) => {
  const url = [
    config?.method,
    config?.url,
    stringify(config?.params),
    stringify(typeof config?.data === 'string' ? JSON.parse(config?.data) : config?.data), // 请求的data为对象，相应的data为字符串，所以需加判断
  ].join('&');
  if (pending.has(url)) {
    const cancel = pending.get(url);
    cancel(url);
    pending.delete(url);
  }
};

/**
 * 添加请求
 * @param {Object} config
 */
export const addPending = (config) => {
  const url = [
    config.method,
    config.url,
    stringify(config.params),
    stringify(typeof config?.data === 'string' ? JSON.parse(config?.data) : config?.data),
  ].join('&');
  config.cancelToken =
    config.cancelToken ||
    new axios.CancelToken((cancel) => {
      if (pending.has(url)) {
        cancel(url); // 取消上一次请求
      } else {
        pending.set(url, cancel);
      }
    });
};

/**
 * 清空 pending 中的请求（在路由跳转时调用）
 */
export const clearPending = () => {
  return new Promise(function (resolve) {
    for (const [url, cancel] of pending) {
      cancel(url);
    }
    pending.clear();
    resolve(true);
  });
};

/**
 * 返回取消请求配置对象
 * @param {Sting} type 接口名
 * @param {Array} cancelList  需要请求上次请求的接口集合
 * @param {Object} _this 当前的对象
 * @returns
 */
export function cancelObj(type, cancelList, _this) {
  return cancelList.includes(type)
    ? {
        cancelToken: new axios.CancelToken(function executor(c) {
          // executor 函数接收一个 cancel 函数作为参数
          _this.cancel = c;
        }),
      }
    : {};
}
