// iframe域名
export const DOMAIN_NAME = 'https://report.itianding.com'
// 当前环境
const currentEnv = import.meta.env.VITE_MODE_API_KEY
let _list
switch (currentEnv) {
  case 'production':
    _list = import('./productionList')
    break;
  case 'test':
    _list = import('./testList')
    break;
  case 'uat':
    _list = import('./uatList')
    break;
  default:
    _list = import('./productionList')
    break;
}
export const listPromise = _list