import axios from 'axios';
import { Message, MessageBox } from 'element-ui';
import { removeToken, getToken } from '@/utils/auth';
import baseUrl, { unifiedURI } from './baseUrl';

const server = axios.create({
  // 设置超时时间
  timeout: 10 * 1000,
  withCredentials: true,
  baseURL: baseUrl,
});

// post请求头
server.defaults.headers.post['Content-Type'] = 'application/x-www-form-urlencoded;charset=UTF-8';

// 请求拦截器
server.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `bearer ${token}`;
    }
    if (config.dataType !== 'formData') {
      config.data = {
        data: Array.isArray(config.data) ? [...config.data] : { ...config.data },
        header: {
          client: 'WEB',
          ingressTime: new Date().getTime(),
          resourceId: 0,
        },
      };
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 响应拦截器
server.interceptors.response.use(
  async (response) => {
    if (response.status === 200) {
      const res = response.data;
      if (res.errorCode === 0) {
        return Promise.resolve(res);
      }
      if (response.config.responseType === 'blob') {
        return Promise.resolve(response);
      }
      Message.error({
        message: res.message,
      });
      if (res.errorCode === 512345) {
        await MessageBox.confirm('进入该系统前需要重新登录, 点击确定跳转登录页', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        });
        removeToken();
        window.location.replace(`${unifiedURI()}`);
      }
      return Promise.reject(res);
    }
    return Promise.reject(response);
  },
  // 服务器状态码不是200的情况
  (error) => {
    if (error.response.status) {
      switch (error.response.status) {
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
          Message.error({
            message: error.response.data.message,
          });
          break;
      }
      return Promise.reject(error.response);
    }
  }
);

export default server;
