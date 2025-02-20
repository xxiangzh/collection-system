import Vue from 'vue';
import axios from 'axios';
import { Message, MessageBox } from 'element-ui';
import { removeToken, getToken } from '@/utils/auth';
import { removePending, addPending } from '@/utils/pending';
import baseUrl, { unifiedURI, service, baseUrlPHPApi } from './baseUrl';
import router from '@/router';
import store from '@/store';
import { useProject } from '@/hooks/event/useProject';

const { phpApi } = service;

export function getCurMenu() {
  return (
    store.state.menu.menuInfo[router?.currentRoute?.path] ??
    store.state.menu.menuInfo[router?.currentRoute?.meta?.activeMenu] ??
    null
  );
}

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

const codeMessage = {
  200: '服务器成功返回请求的数据。',
  201: '新建或修改数据成功。',
  202: '一个请求已经进入后台排队（异步任务）。',
  204: '删除数据成功。',
  400: '发出的请求有错误，服务器没有进行新建或修改数据的操作。',
  401: '登录过期，请重新登录', // '用户没有权限（令牌、用户名、密码错误）。'
  403: '用户得到授权，但是访问是被禁止的。',
  404: '发出的请求针对的是不存在的记录，服务器没有进行操作。',
  406: '请求的格式不可得。',
  410: '请求的资源被永久删除，且不会再得到的。',
  422: '当创建一个对象时，发生一个验证错误。',
  500: '服务器发生错误，请检查服务器。',
  502: '网关错误。',
  503: '服务不可用，服务器暂时过载或维护。',
  504: '网关超时。',
};

const server = axios.create({
  baseURL: baseUrl,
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
    config.headers = {
      ...config.headers,
      client: 'WEB',
    };
    if (config.url?.includes(phpApi)) {
      config.baseURL = baseUrlPHPApi();
    } else {
      config.headers.vtag = import.meta.env.VITE_VTAG || 'a';
    }
    const projectId = config.headers?.projectId ?? useProject().projectId;
    if (projectId && !['undefined', 'null'].includes(projectId)) {
      config.headers.projectId = projectId;
    }
    /**
     * config.__retryCount 是为了处理超时重新请求数据
     */
    if (config.dataType !== 'formData' && !config.__retryCount) {
      config.data = {
        data: config.data ?? {},
      };
      // eslint-disable-next-line no-param-reassign
      config = Vue.prototype.$operationLog.requestInterceptor(config, getCurMenu());
      try {
        const ladderPriceNumTolabel = (ladderPrice) => {
          const arr = typeof ladderPrice === 'string' ? JSON.parse(ladderPrice) : ladderPrice;
          return arr
            .map(({ start, price }, index) => {
              const end = arr[index + 1]?.start ?? '+∞';
              return `(${start}, ${end}), ${price}元`;
            })
            .join(';');
        };
        if (config.data.data.ladderPriceNum) {
          config.data.data.ladderPriceNum = ladderPriceNumTolabel(config.data.data.ladderPrice);
        }
        if (config.data.beforeData?.ladderPriceNum) {
          config.data.beforeData.ladderPriceNum = ladderPriceNumTolabel(config.data.beforeData.ladderPrice);
        }
      } catch (error) {
        console.log(error);
      }
    }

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
        const res = response.data;
        // 特殊处理上传、下载文件
        if (response.config.responseType === 'blob') {
          return Promise.resolve(response);
        }
        if (res.errorCode === 0) {
          return Promise.resolve(res);
        } else {
          switch (res.errorCode) {
            case 512345:
              if (window.location.href.includes('ebank/index')) {
                removeToken();
                window.location.replace(
                  `${unifiedURI()}#/owner-login?redirect=${window.encodeURIComponent(window.location.href)}`
                );
                return;
              }
              await MessageBox.confirm('登录已失效, 点击确定跳转登录页', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning',
              });
              removeToken();
              window.location.replace(`${unifiedURI()}#/login`);
              break;
            case 800001:
              Message.warning({
                message: res.message,
              });
              return Promise.resolve(res);
            case 800002:
              Message.error({
                message: res.message,
              });
              return Promise.reject(res);
            default:
              if (response.config?.errorCallback) {
                response.config?.errorCallback(res);
              } else if (!response.config?.noShowErrorMes) {
                Message.error({
                  message: res.message,
                });
              }
              return Promise.reject(res);
          }
          return false;
        }
      default:
        const { status } = response;
        const errorText = response.statusText || codeMessage[status];
        if (!response.config?.noShowErrorMes) {
          Message.error({
            message: errorText,
            // message: `${response.statusText}`,
          });
        }
        return Promise.reject();
    }
  },
  // 请求响应异常处理
  (error) => {
    // 在请求结束后，移除本次请求
    removePending(error.config);
    if (axios.isCancel(error)) {
      throw new Error('cancel');
    }
    const { response, config, message } = error;
    if (response) {
      errorHandle(response.status, response.data.message);
      return Promise.reject(response);
    }
    // else if (!window.navigator.onLine || code === 'ECONNABORTED' || message.includes('timeout')) {
    //   // 这种情况不处理，一直请求
    // }
    else if (message.includes('Network Error')) {
      /**
       * 请求超时处理
       * 并在设置的请求次数内，重新请求数据
       */
      // 设置变量即跟踪重试次数
      config.__retryCount = config.__retryCount || 1;
      if (config.__retryCount >= config.retry) {
        // Message.error({
        //   message: '请求超时，请检查网络是否正常',
        // });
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
        config.cancelToken = null;
        return server.request(config);
      });
    } else {
      Message.error({ message });
      return Promise.reject(error);
    }
  }
);

export default server;
