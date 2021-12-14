import axios from 'axios';
import qs from 'qs';

const pending = new Map();

/**
 * 添加请求
 * @param {Object} config
 */
export const addPending = (config) => {
  const url = [config.method, config.url, qs.stringify(config.params), qs.stringify(config.data)].join('&');
  config.cancelToken =
    config.cancelToken ||
    new axios.CancelToken((cancel) => {
      if (!pending.has(url)) {
        pending.set(url, cancel);
      }
    });
};

/**
 * 移除请求
 * @param {Object} config
 */
export const removePending = (config) => {
  const url = [config.method, config.url, qs.stringify(config.params), qs.stringify(config.data)].join('&');
  if (pending.has(url)) {
    const cancel = pending.get(url);
    cancel(url);
    pending.delete(url);
  }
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
