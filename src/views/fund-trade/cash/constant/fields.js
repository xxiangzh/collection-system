export const FIELD_LIST = [
  {
    label: '存现日期',
    value: 'depDate',
    type: 'date',
    event: 'depDate',
    el: {
      clearable: true,
      type: 'daterange',
      valueFormat: 'yyyy-MM-dd HH:mm:ss',
      'default-time': ['00:00:00', '23:59:59'],
    },
  },
  {
    label: '存现账户',
    value: 'accountNoList',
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
    label: '状态',
    value: 'isDep',
    type: 'select',
    list: 'stateList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '认领状态',
    value: 'isClaim',
    type: 'select',
    list: 'claimStateList',
    hidden: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '银行交易流水号',
    value: 'bankTranNo',
    type: 'input',
    hidden: true,
    el: {
      clearable: true,
    },
  },
];

export const SEARCH_FIELD_LIST_DIALOG = [
  {
    label: '物业项目',
    value: 'projectId',
    type: 'select',
    event: 'projectId',
    list: 'projectList',
    show: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      filterable: true,
      clearable: true,
      placeholder: '请选择物业项目',
    },
  },
  {
    label: '收款时间',
    value: 'payTime',
    type: 'slot',
    slotName: 'form-payTime',
  },
  {
    label: '实收金额',
    value: 'payAmount',
    type: 'slot',
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];

export const FIELD_LIST_DIALOG = [
  {
    label: '存现银行账户',
    value: 'accountNo',
    type: 'select',
    list: 'accountNoList',
    required: true,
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
    label: '本次存现金额',
    value: 'depAmount',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '抹零',
    value: 'eraseAmount',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '备注',
    value: 'remark',
    type: 'input',
    el: {
      clearable: true,
      type: 'textarea',
      maxlength: 300,
      showWordLimit: true,
      style: {
        width: '598px',
      },
    },
  },
];

export function generateTimeEl(day = 31) {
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
      const ts = 60 * 60 * 24 * 1000 * day;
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
