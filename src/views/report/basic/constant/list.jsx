// 当前环境
const currentEnv = import.meta.env.VITE_MODE_API_KEY
// 正式环境的列表
import { PRODUCTION_REPORT_LIST } from './productionList'
// 测试环境的列表
import { TEST_REPORT_LIST } from './testList'
// iframe域名
export const DOMAIN_NAME = 'http://report.itianding.com'

let report_list
switch (currentEnv) {
  case 'production':
    report_list = PRODUCTION_REPORT_LIST
    break;
  default:
    report_list = TEST_REPORT_LIST
    break;
}
export const REPORT_LIST = report_list.map((item, index) => {
  return {
    ...item,
    id: index,
    children: item.children.map((it, i) => {
      return {
        ...it,
        id: `${index}-${i}`
      }
    })
  }
})