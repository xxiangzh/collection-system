export const RULES = {};

export const FIELD_LIST = [
  {
    label: '物业项目',
    value: 'projectId',
    type: 'select',
    list: 'projectList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '分摊方案名称',
    value: 'name',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '分摊方案编码',
    value: 'code',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '分摊方式',
    value: 'type',
    type: 'select',
    list: 'shareWaylist',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '分摊基数类型',
    value: 'way',
    type: 'select',
    list: 'shareTypeList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
    el: {
      clearable: true,
    },
  },
  // {
  //   label: '分摊基数类型',
  //   value: 'shareType',
  //   type: 'slot',
  //   required: true,
  //   el: {
  //     clearable: true,
  //   },
  // },
  {
    label: '分摊值计入',
    value: 'productId',
    type: 'select',
    list: 'shareValueList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '状态',
    value: 'isEnable',
    type: 'slot',
    required: true,
    className: 'form-col-start-1',
    el: {
      clearable: true,
    },
  },
  // {
  //   label: '全额仪表',
  //   value: 'fullMeterId',
  //   type: 'select',
  //   list: 'fullMeterList',
  //   required: false,
  //   defaultProps: {
  //     label: 'label',
  //     value: 'value',
  //   },
  //   el: {
  //     clearable: true,
  //   },
  // },
  // {
  //   label: '差额上限仪表',
  //   value: 'upperMeterId',
  //   type: 'input',
  //   required: false,
  //   el: {
  //     clearable: true,
  //   },
  // },
  // {
  //   label: '差额下限仪表',
  //   value: 'lowerMeterIds',
  //   type: 'input',
  //   required: false,
  //   el: {
  //     clearable: true,
  //   },
  // },
  // {
  //   type: 'button',
  //   className: 'form-item--btns',
  // },
];
// export const FIELD_LIST2 = [
//   {
//     label: '物业项目',
//     value: 'projectId',
//     type: 'select',
//     list: 'projectList',
//     defaultProps: {
//       label: 'label',
//       value: 'value',
//     },
//     required: true,
//     el: {
//       clearable: true,
//     },
//   },
//   {
//     label: '分摊方案名称',
//     value: 'name',
//     type: 'input',
//     required: true,
//     el: {
//       clearable: true,
//     },
//   },
//   {
//     label: '分摊方案编码',
//     value: 'code',
//     type: 'input',
//     required: true,
//     el: {
//       clearable: true,
//     },
//   },
//   {
//     label: '分摊方式',
//     value: 'type',
//     type: 'select',
//     list: 'shareWaylist',
//     defaultProps: {
//       label: 'label',
//       value: 'value',
//     },
//     required: true,
//     el: {
//       clearable: true,
//     },
//   },
//   {
//     label: '分摊基数类型',
//     value: 'way',
//     type: 'select',
//     list: 'shareTypeList',
//     defaultProps: {
//       label: 'label',
//       value: 'value',
//     },
//     required: true,
//     el: {
//       clearable: true,
//     },
//   },
//   // {
//   //   label: '分摊基数类型',
//   //   value: 'shareType',
//   //   type: 'slot',
//   //   required: true,
//   //   el: {
//   //     clearable: true,
//   //   },
//   // },
//   {
//     label: '分摊值计入',
//     value: 'productId',
//     type: 'select',
//     list: 'shareValueList',
//     defaultProps: {
//       label: 'label',
//       value: 'value',
//     },
//     required: true,
//     el: {
//       clearable: true,
//     },
//   },
//   {
//     label: '是否生效',
//     value: 'isEnable',
//     type: 'slot',
//     required: true,
//     className: 'form-col-start-1',
//     el: {
//       clearable: true,
//     },
//   },
//   // {
//   //   label: '全额仪表',
//   //   value: 'fullMeterId',
//   //   type: 'select',
//   //   list: 'fullMeterList',
//   //   required: false,
//   //   defaultProps: {
//   //     label: 'label',
//   //     value: 'value',
//   //   },
//   //   el: {
//   //     clearable: true,
//   //   },
//   // },
//   {
//     label: '差额上限仪表',
//     value: 'upperMeterId',
//     type: 'select',
//     list: 'fullMeterList',
//     required: false,
//     defaultProps: {
//       label: 'label',
//       value: 'value',
//     },
//     el: {
//       clearable: true,
//     },
//   },
//   {
//     label: '差额下限仪表',
//     value: 'lowerMeterId',
//     type: 'select',
//     list: 'fullMeterList',
//     required: false,
//     defaultProps: {
//       label: 'label',
//       value: 'value',
//     },
//     el: {
//       clearable: true,
//     },
//   },
//   {
//     type: 'button',
//     className: 'form-item--btns',
//   },
// ];

export const BTN_LIST = [
  { label: '确 定', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];
