// 环境的接口域名
const baseUrl = () => {
  switch (import.meta.env.VITE_MODE_API_KEY) {
    case 'production':
      return '';
    case 'uat':
      return 'https://bop-gateway-uat.itianding.com';
    case 'test':
      return 'https://gateway-test.itianding.com';
    case 'integration':
      return 'http://120.79.150.108:3100';
    case 'development':
      return 'http://120.79.150.108:8040';
    case 'mock':
      return '';
    default:
      // return 'https://gateway-test.itianding.com';
      // return 'http://120.79.150.108:8040';
      return 'http://192.168.18.108:8004';
  }
};

/**
 * service 接口访问的二级域名前缀
 * @base 基础
 * @config 配置中心
 * @core 认证
 * @file 文件上传
 */
export const service = {
  base: '/bop-charge',
  portal: '/bop-portal',
  core: '/bop-core',
  config: '/bop-base',
  file: '/bop-file',
  oms: '/bop-oms',
};

// 统一门户地址
export const unifiedURI = () => {
  switch (import.meta.env.VITE_MODE_API_KEY) {
    case 'production':
      return 'http://portal.itianding.com/';
    case 'uat':
      return 'http://portal-uat.itianding.com/';
    case 'test':
      return 'http://portal-test.itianding.com/';
    case 'integration':
      return 'http://192.168.18.106:6006/';
    case 'development':
    case 'localhost':
      return 'http://192.168.18.108:6006/';
    default:
      return 'http://portal-test.itianding.com/';
  }
};

// 业主版url
export const ownerMobileUrl = () => {
  switch (import.meta.env.VITE_MODE_API_KEY) {
    case 'production':
      return 'http://portal.itianding.com/';
    case 'uat':
      return 'https://ownerapp-uat.itianding.com/';
    case 'test':
      return 'https://owner-test.itianding.com/';
    // case 'development':
    // case 'localhost':
    //   return 'http://192.168.18.108:6008/';
    default:
      return 'https://owner-test.itianding.com/';
  }
};

export default baseUrl();
