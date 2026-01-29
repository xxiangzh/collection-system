// 环境的接口域名
const baseUrl = () => {
  console.log(import.meta.env.VITE_MODE_API_KEY);
  switch (import.meta.env.VITE_MODE_API_KEY) {
    case 'production':
      return 'https://gateway.itianding.com';
    case 'uat':
      return 'https://bop-gateway-uat.itianding.com';
    case 'test':
      return 'https://gateway-test.itianding.com';
    case 'integration':
      return 'http://192.168.18.106:8004';
    case 'development':
      return 'http://192.168.18.108:8004';
    case 'stage':
      return 'https://bop-gateway-stage.itianding.com';
    default:
      // return '/basic-api'; // uat
      return 'https://gateway-test.itianding.com';
    // return 'http://192.168.18.108:8004';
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
  ownerApp: '/bop-iot-owner-app',
  msg: 'bop-message',
  idc: '/bop-idc',
  phpApi: '/v13',
  review: '/bop-review',
  finance: '/bop-finance',
  tag: '/bop-tag',
  aep: '/bop-aep',
};

// 统一门户地址
export const unifiedURI = () => {
  switch (import.meta.env.VITE_MODE_API_KEY) {
    case 'production':
      return 'https://portal.itianding.com/';
    case 'uat':
      return 'http://portal-uat.itianding.com/';
    case 'test':
      return 'http://portal-test.itianding.com/';
    case 'integration':
      return 'http://192.168.18.106:6006/';
    case 'development':
    case 'localhost':
      return 'http://192.168.18.108:6006/';
    case 'stage':
      return 'https://portal-stage.itianding.com/';
    default:
      return 'http://portal-test.itianding.com/';
  }
};

// 业主版url
export const ownerMobileUrl = () => {
  switch (import.meta.env.VITE_MODE_API_KEY) {
    case 'production':
      return 'https://ownerapp-cdn.itianding.com/';
    case 'uat':
      return 'https://ownerapp-uat.itianding.com/';
    case 'test':
      return 'https://owner-test.itianding.com/';
    case 'development':
    case 'localhost':
      return 'https://owner-test.itianding.com/';
    case 'stage':
      return 'https://ownerapp-stage.itianding.com/';
    default:
      return 'https://owner-test.itianding.com/';
  }
};

export const tmsUrl = () => {
  switch (import.meta.env.VITE_MODE_API_KEY) {
    case 'production':
      return 'https://tms.itianding.com';
    case 'uat':
      return 'https://tms-test.itianding.com';
    case 'test':
      return 'https://tms-test.itianding.com';
    case 'development':
    case 'localhost':
      return 'https://tms-test.itianding.com';
    case 'stage':
      return 'https://tms-test.itianding.com';
    default:
      return 'https://tms-test.itianding.com';
  }
};

// php的app接口域名
export const baseUrlPHPApi = () => {
  switch (import.meta.env.VITE_MODE_API_KEY) {
    case 'production':
      return 'https://api.zanjiahao.com';
    case 'stage':
      return 'https://api.test.zanjiahao.com';
    case 'uat':
      return 'https://api.test.zanjiahao.com';
    case 'test':
      return 'https://api.test.zanjiahao.com';
    default:
      return 'https://api.test.zanjiahao.com';
  }
};

export default baseUrl();

export const fcsUrl = () => {
  switch (import.meta.env.VITE_MODE_API_KEY) {
    case 'production':
      return 'https://bop-fcs-prod.itianding.com';
    case 'uat':
      return 'https://bop-fcs-uat.itianding.com';
    case 'test':
      return 'https://bx3-fcs-test.itianding.com';
    case 'integration':
      return 'https://bx3-fcs-test.itianding.com';
    case 'development':
      return 'https://bx3-fcs-test.itianding.com';
    case 'stage':
      return 'https://bop-fcs-stage.itianding.com';
    default:
      return 'https://bx3-fcs-test.itianding.com';
  }
};
