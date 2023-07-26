export const FIELD_LIST = [
  {
    label: '分润方案名称',
    value: 'clearName',
    type: 'input',
    required: true,
    el: {
      clearable: true,
      maxlength: 20,
      'show-word-limit': true,
      style: 'width: 350px',
    },
  },
  {
    label: '方案级别',
    value: 'billType',
    event: 'billType',
    type: 'select',
    list: 'billTypeList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      style: 'width: 350px',
    },
  },
  {
    label: '物业项目',
    value: 'projectId',
    event: 'projectId',
    type: 'select',
    list: 'projectList',
    required: true,
    show: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      style: 'width: 350px',
    },
  },
  {
    label: '奖励类别名称',
    value: 'clearType',
    event: 'clearType',
    type: 'select',
    list: 'clearTypeList',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      style: 'width: 350px',
    },
  },
  {
    label: '欠款回收比例',
    value: 'clearRate',
    type: 'input',
    slot: 'append',
    slotName: '%',
    required: true,
    'v-inputLimit': { limit: 2, type: '+', min: 0, max: 100 },
    el: {
      clearable: true,
      style: 'width: 350px',
    },
  },
  {
    label: '计提点',
    value: 'rewardRate',
    type: 'input',
    slot: 'append',
    slotName: '%',
    required: true,
    'v-inputLimit': { limit: 2, type: '+', min: 0, max: 100 },
    el: {
      clearable: true,
      style: 'width: 350px',
    },
  },
  {
    label: '',
    value: 'conditionLine',
    type: 'slotChunk',
  },
  {
    label: '计费月份',
    value: 'billMonthRange',
    event: 'billMonthRange',
    type: 'select',
    list: 'rangeList',
    required: true,
    show: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      style: 'width: 100px'
    },
    appendItems: [
      {
        label: '月份',
        value: 'billMonth',
        type: 'date',
        required: true,
        show: true,
        el: {
          type: 'month',
          clearable: false,
          format:'yyyy-MM',
          'value-format': 'yyyy-MM',
        }
      },
      {
        label: '月份',
        value: 'billMonthArr',
        type: 'date',
        required: true,
        show: false,
        el: {
          type: 'monthrange',
          clearable: false,
          format:'yyyy-MM',
          'value-format': 'yyyy-MM',
        }
      },
    ]
  },
  {
    label: '收费类别',
    value: 'billTypeIdRange',
    type: 'select',
    list: 'rangeList',
    show: true,
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      style: 'width: 100px',
      disabled: true
    },
    appendItems: [
      {
        label: '收费类别',
        value: 'billTypeIdArr',
        type: 'cascader',
        list: 'productSelectList',
        required: true,
        el: {
          props: {
            multiple: true,
            children: 'products',
            label: 'name',
            value: 'id',
            emitPath: false,
          }
        },
      },
      {
        label: '违约金',
        value: 'penalInput',
        type: 'input',
        show: false,
        required: true,
        el: {
          clearable: true,
          disabled: true
        },
      },
    ]
  },
]