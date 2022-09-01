// iframe域名
// 当前环境
export const currentEnv = import.meta.env.VITE_MODE_API_KEY
let _list, _domain_name
switch (currentEnv) {
  case 'production':
    _list = import('./productionList')
    _domain_name = 'https://report.itianding.com'
    break;
  case 'test':
    _list = import('./testList')
    _domain_name = 'http://report.itianding.com'
    break;
  case 'uat':
    _list = import('./uatList')
    _domain_name = 'http://report.itianding.com'
    break;
  default:
    _list = import('./productionList')
    _domain_name = 'http://report.itianding.com'
    break;
}
export const DOMAIN_NAME = _domain_name

export const listPromise = _list

