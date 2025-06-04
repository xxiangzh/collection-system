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
      const ts = 60 * 60 * 24 * 30 * 1000;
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
    disabledDate,
  },
};

export const FIELD_LIST = [
  {
    label: '交易时间',
    value: 'tranTime',
    type: 'date',
    hidden: true,
    event: 'tranTime',
    el,
  },
  {
    label: '收款银行账户',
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
    },
  },
  {
    label: '付款方户名',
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
    label: '认领方式',
    value: 'claimWay',
    type: 'select',
    list: 'claimWayList',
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
    label: '已认领项目',
    value: 'claimProjectId',
    type: 'select',
    list: 'projectList',
    hidden: true,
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
];
