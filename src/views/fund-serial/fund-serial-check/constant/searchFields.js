export function generateTimeEl() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  function disabledDate(time) {
    // 禁用今日及之后的日期
    return time.getTime() >= today.getTime();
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
                return (
                  time.getTime() >= today.getTime() ||
                  time.getTime() >= date.getTime() + ts ||
                  time.getTime() <= date.getTime() - ts
                );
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
    label: '校验结果说明',
    value: 'checkDescription',
    type: 'select',
    list: 'checkDescriptionList',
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
