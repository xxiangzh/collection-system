/*
 * @Author: liuyuchao
 * @Date: 2019-12-09 10:43:31
 * @LastEditors: dlb
 * @LastEditTime: 2021-05-14 14:19:23
 */
import axios from 'axios';
import { Message, MessageBox } from 'element-ui';
import { removeToken, getToken } from '@/utils/auth';
import { removePending, addPending } from '@/utils/pending';
import { unifiedURI, fcsUrl } from './baseUrl';

/**
 * 请求失败后的错误统一处理
 * @param {Number} status 请求失败的状态码
 */
const errorHandle = (status, other) => {
  switch (status) {
    // 403 token过期
    case 403:
      // 清除token
      removeToken();
      break;
    // 404请求不存在
    case 404:
      Message.error({
        message: '网络请求不存在',
      });
      break;
    // 其他错误，直接抛出错误提示
    default:
      Message.error({ message: other });
      break;
  }
};

const server = axios.create({
  baseURL: fcsUrl(),
  headers: {
    get: {
      'Content-Type': 'application/json;charset=utf-8',
    },
    post: {
      'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8',
    },
  },
  // 跨域请求时是否需要使用凭证
  withCredentials: true,
  // 设置超时时间
  // timeout: 60 * 1000,
  // 使用async-await，处理reject情况较为繁琐，所以全部返回resolve，在业务代码中处理异常
  validateStatus() {
    return true;
  },
  // 设置全局请求次数
  retry: 10,
  // 设置全局请求间隙
  retryDelay: 1000,
});

// 请求拦截器
server.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `bearer ${token}`;
    }
    // headers拓展字段
    // config.headers = {
    //   ...config.headers,
    //   client: 'WEB',
    // };

    /**
     * config.__retryCount 是为了处理超时重新请求数据
     */
    // if (config.dataType !== 'formData' && !config.__retryCount) {
    //   config.data = {
    //     data: config.data ?? {},
    //   };
    // }

    // 缓存请求Pending列表
    addPending(config);

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
server.interceptors.response.use(
  async (response) => {
    // 在请求结束后，移除本次请求
    removePending(response.config);

    switch (response.status) {
      case 200:
        const Data = response.data;
        // 返回二进制的情况
        if (Data instanceof Blob) return Promise.resolve(response);
        if (Data.access_token !== undefined) {
          // 特殊处理获取 token 接口
          return Promise.resolve(Data);
        } else {
          // 合并 java 和 php 数据结构
          const NEW_DATA = {
            data: Data.data ?? null,
            status: Data.status ?? Data.errorCode ?? Data.code,
            msg: Data.message ?? Data.msg,
            info: Data.info,
          };

          if (NEW_DATA.status !== undefined && NEW_DATA.status !== 0) {
            /**
             * 4000:非法的 token; 512345: token 过期了
             */
            switch (NEW_DATA.status) {
              case 4000:
              case 1001:
              case 512345:
                await MessageBox.confirm('登录已失效, 点击确定跳转登录页', '提示', {
                  confirmButtonText: '确定',
                  cancelButtonText: '取消',
                  type: 'warning',
                });
                removeToken();
                window.location.replace(`${unifiedURI()}#/login`);
                break;
              default:
                Message({
                  message: NEW_DATA.msg,
                  type: 'error',
                });
                return Promise.reject(NEW_DATA);
            }
            return false;
          } else {
            return Promise.resolve(NEW_DATA);
          }
        }
      default:
        errorHandle(response.status, '请求异常');
        return Promise.reject(response);
    }
  },
  // 请求响应异常处理
  (error) => {
    if (axios.isCancel(error)) return false;
    const { response, config, message } = error;
    if (response) {
      errorHandle(response.status, response.data.message);
      return Promise.reject(response);
    } else if (message.includes('Network Error')) {
      /**
       * 请求超时处理
       * 并在设置的请求次数内，重新请求数据
       */
      // 设置变量即跟踪重试次数
      config.__retryCount = config.__retryCount || 1;
      if (config.__retryCount >= config.retry) {
        //   Message.error({
        //     message: '请求超时，请检查网络是否正常',
        //   });
        return Promise.reject(response?.data || error);
      }
      config.__retryCount += 1;
      // 创建延时器等待发送重试请求
      const resquestAgain = new Promise((resolve) => {
        setTimeout(() => {
          resolve();
        }, config.retryDelay);
      });
      // 返回重试请求
      return resquestAgain.then(() => {
        return server.request(config);
      });
    } else {
      Message.error({ message });
      return Promise.reject(error);
    }
  }
);

export default server;
