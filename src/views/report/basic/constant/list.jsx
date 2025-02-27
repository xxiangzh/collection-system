// iframe域名
// 当前环境
export const currentEnv = import.meta.env.VITE_MODE_API_KEY
let _domain_name
switch (currentEnv) {
  case 'production':
    _domain_name = 'https://report.itianding.com'
    break;
  case 'test':
    _domain_name = 'http://report.itianding.com'
    break;
  case 'uat':
    _domain_name = 'https://report.itianding.com'
    break;
  case 'stage':
    _domain_name = 'https://report.itianding.com'
    break;
  default:
    _domain_name = 'http://report.itianding.com'
    break;
}
export const DOMAIN_NAME = _domain_name