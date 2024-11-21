/*
 * @Author: your name
 * @Date: 2021-12-24 16:07:11
 * @LastEditTime: 2021-12-24 16:07:11
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \elm-secondaryg:\project\PC\collection-system\src\views\receivable\payment-notice\constant\searchFields.js
 */
export const FIELD_LIST = [
  // {
  //   label: '物业项目',
  //   value: 'projectId',
  //   type: 'select',
  //   list: 'projectList',
  //   event: 'projectId',
  //   defaultProps: {
  //     label: 'label',
  //     value: 'value',
  //   },
  // },
  // {
  //   label: '楼栋单元',
  //   value: 'buildingId',
  //   type: 'select',
  //   list: 'buildingsList',
  //   hidden: true,
  //   defaultProps: {
  //     label: 'label',
  //     value: 'value',
  //   },
  //   el: {
  //     clearable: true,
  //     filterable: true,
  //   },
  // },
  // {
  //   label: '房间号',
  //   value: 'roomNo',
  //   type: 'input',
  //   hidden: true,
  //   el: {
  //     clearable: true,
  //   },
  // },
  {
    label: '计费对象',
    value: 'chargeObjectName',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
      placeholder: '请输入楼栋/房号/公区',
    },
  },
  {
    label: '客户名称',
    value: 'customerName',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  // {
  //   type: 'button',
  //   className: 'form-item--btns',
  // },
];
