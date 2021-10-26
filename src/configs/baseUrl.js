// 环境的接口域名
const baseUrl = () => {
  switch (import.meta.env.VITE_MODE_API_KEY) {
    case 'production':
      return '';
    case 'test':
      return 'https://gateway-test.itianding.com';
    case 'mock':
      return '';
    default:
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
};

// 统一门户地址
export const unifiedURI = () => {
  switch (import.meta.env.VITE_MODE_API_KEY) {
    case 'production':
      return 'https://portal.shenzhenpoly.com/';
    case 'test':
      return 'http://unified.shenzhenpoly.com/';
    default:
      return 'http://unified.shenzhenpoly.com/';
  }
};

export default baseUrl();
