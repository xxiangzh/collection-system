export function generateTimeEl() {
  function disabledDate() {
    return false;
  }

  const el = {
    clearable: true,
    type: 'daterange',
    valueFormat: 'yyyy-MM-dd HH:mm:ss',
    'default-time': ['00:00:00', '23:59:59'],
    'picker-options': {
      onPick({ maxDate, minDate }) {
        el.setDisabledDate({ maxDate, minDate });
      },
      disabledDate,
    },
    setDisabledDate({ maxDate, minDate } = {}) {
      const ts = 60 * 60 * 24 * 31 * 1000;
      el['picker-options'] = {
        ...el['picker-options'],
        disabledDate:
          (maxDate && !minDate) || (minDate && !maxDate)
            ? function (time) {
                const date = maxDate || minDate;
                return time.getTime() >= date.getTime() + ts || time.getTime() <= date.getTime() - ts;
              }
            : disabledDate,
      };
    },
  };

  return el;
}

export const FIELD_LIST = [
  {
    label: '组织机构',
    value: 'deptId',
    type: 'slot',
    className: 'select-organiza',
    slotName: 'form-deptId',
  },
  {
    label: '交易时间',
    value: 'tranTime',
    type: 'slot',
    slotName: 'form-tranTime',
  },
  {
    label: '本方开户行账户',
    value: 'accountNoArr',
    type: 'select',
    list: 'accountNoList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      multiple: true,
      filterable: true,
      'collapse-tags': true,
      'popper-class': 'account-no-select-popper',
    },
  },
  {
    label: '对方账户名称',
    value: 'oppAccountName',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '交易金额',
    value: 'tranAmount',
    type: 'slot',
    slotName: 'form-tranAmount',
  },
  {
    label: '银行流水号',
    value: 'bankTranNo',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '摘要信息',
    value: 'smy',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '附言信息',
    value: 'lvmsg',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '类型',
    value: 'serialType',
    type: 'select',
    list: 'serialTypeList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
    },
  },
  {
    label: '交易类型',
    value: 'fundTranType',
    type: 'select',
    list: 'fundTranTypeList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
    },
  },
  {
    label: '已平账组织',
    value: 'allocProjectId',
    type: 'tree-select',
    list: 'deptList',
    className: 'select-organiza',
    el: {
      clearable: true,
      filterable: true,
    },
    defaultProps: {
      label: 'name',
      value: 'id',
    },
  },
  {
    label: '平账方式',
    value: 'allocWay',
    type: 'select',
    list: 'allocWayList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
    },
  },
  {
    label: '数据来源',
    value: 'dataSource',
    type: 'select',
    list: 'dataSourceList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
    },
  },
];

export const SEARCH_FIELD_LIST_BATCH_ALLOC = [
  {
    label: '本方开户行账户',
    value: 'accountNoArr',
    type: 'select',
    list: 'accountNoList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      multiple: true,
      filterable: true,
      'collapse-tags': true,
      'popper-class': 'account-no-select-popper',
    },
  },
  {
    label: '交易时间',
    value: 'tranTime',
    type: 'slot',
    slotName: 'form-tranTime',
  },
  {
    label: '交易类型',
    value: 'fundTranType',
    type: 'select',
    list: 'fundTranTypeList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
    },
  },
  {
    label: '交易金额',
    value: 'tranAmount',
    type: 'slot',
    slotName: 'form-tranAmount',
  },
  {
    label: '对方账户名称',
    value: 'oppAccountName',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '银行流水号',
    value: 'bankTranNo',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '类型',
    value: 'serialType',
    type: 'select',
    list: 'serialTypeList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true,
    },
  },
  {
    label: '摘要信息',
    value: 'smy',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];

export const SEARCH_FIELD_LIST_ALLOC = [
  {
    label: '组织机构',
    value: 'deptId',
    // type: 'tree-select',
    type: 'slot',
    list: 'deptList',
    className: 'select-organiza',
    el: {
      clearable: true,
      filterable: true,
    },
    defaultProps: {
      label: 'name',
      value: 'id',
    },
    showCheckbox: true,
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];

export const SEARCH_FIELD_LIST_DETAIL = [
  {
    label: '组织机构',
    value: 'deptId',
    type: 'tree-select',
    list: 'deptList',
    className: 'select-organiza',
    el: {
      clearable: true,
      filterable: true,
    },
    defaultProps: {
      label: 'name',
      value: 'id',
    },
    showCheckbox: true,
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];
