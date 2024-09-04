import Vue from 'vue';

export const RULES = {};

export const FIELD_LIST = [
  {
    label: '发送日期时间',
    value: 'sendTime',
    type: 'date',
    required: true,
  },
  {
    label: '短信模板文本',
    value: 'smsTemplateText',
    type: 'input',
    required: true,
    el: {
      disabled: true,
      type: 'textarea',
    },
  },
  {
    label: '推送类型',
    value: 'pushType',
    type: 'select',
    required: true,
  },
  {
    label: '包含用量为0的客户',
    value: 'isIncludeZeroCustomer',
    type: 'slot',
    required: true,
  },
  {
    label: '包含本月费用违约金',
    value: 'isIncludeCurPeriod',
    type: 'slot',
    el: {
      disabled: true,
    },
    required: true,
  },
  {
    label: '推送范围',
    value: 'pushRangeType',
    type: 'input',
    required: true,
  },
  {
    label: '选择楼栋/房号',
    value: 'pushTargetType',
    type: 'select',
    required: true,
    event: 'pushTargetType',
  },
  {
    label: '',
    value: 'pushTargetList',
    type: 'select',
    required: true,
    el: {},
    show: false,
  },
];

export const BTN_LIST = [
  { label: '保存', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];

// 详情
export const FIELD_DETAIL_LIST = [
  {
    label: '物业项目',
    value: 'projectName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '楼栋房间号',
    value: 'buildFloorRoom',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '客户名称',
    value: 'customerName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
];

// 调整金额
export const FIELD_LIST_ADJUST = [
  {
    label: '基本费',
    value: 'productPendingAmount',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '调整金额',
    value: 'amount',
    required: true,
    type: 'inputNumber',
    el: {
      clearable: true,
      precision: 2,
      controls: false,
      placeholder: '请输入调整金额',
    },
  },
  {
    label: '调整原因',
    value: 'description',
    type: 'input',
    el: {
      clearable: true,
      type: 'textarea',
      row: 5,
    },
  },
];

const validateRules = (rule, value, callback) => {
  if (value <= 0) {
    callback(new Error('输入值不能小于0'));
  } else {
    callback();
  }
};
export const FORM_MODEL_RULES = {
  adjustType: [{ required: true, message: '请选择调整方案', trigger: 'change' }],
  increase: [{ required: true, message: '请选择调整范围', trigger: 'change' }],
  description: [
    { required: true, message: '请选择调整范围', trigger: 'change' },
    { max: 100, message: '长度不可超过100字符', trigger: 'blur' },
  ],
  adjustAmount: [
    { required: true, message: '请输入调整金额', trigger: 'blur' },
    { validator: validateRules, trigger: 'blur' },
  ],
  adjustRatio: [
    { required: true, message: '请输入调整比例', trigger: 'blur' },
    { validator: validateRules, trigger: 'blur' },
  ],
};

// 调整违约金
export const FIELD_LIST_LIQUIDATED = [
  {
    label: '违约金',
    value: 'penalAmount',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '调整金额',
    value: 'deductionAmount',
    required: true,
    type: 'inputNumber',
    el: {
      clearable: true,
      precision: 2,
      controls: false,
      placeholder: '请输入调整金额',
      min: 0,
    },
  },
];

// 预收退款
export const FIELD_LIST_REFUND = {
  transferFieldList: [
    {
      label: '收费项',
      value: 'accountId',
      type: 'select',
      list: 'accountIdList',
      defaultProps: {
        label: 'accountName',
        value: 'accountId',
      },
      required: true,
      event: 'accountId',
    },
    {
      label: '账户余额',
      value: 'balance',
      type: 'input',
      required: true,
      el: {
        disabled: true,
      },
    },
    {
      label: '转其他收费项',
      value: 'toAccountId',
      type: 'select',
      list: 'toAccountIdList',
      required: true,
      defaultProps: {
        label: 'accountName',
        value: 'accountId',
      },
      required: true,
      event: 'toAccountId',
    },
    {
      label: '转移金额',
      value: 'transferAmount',
      required: true,
      type: 'inputNumber',
      el: {
        precision: 2,
        controls: false,
        placeholder: '请输入转移金额',
        clearable: true,
      },
    },
    {
      label: '备注',
      value: 'remark',
      type: 'input',
      el: {
        clearable: true,
        type: 'textarea',
        placeholder: Vue.$receiptDes.summary,
        rows: 2,
      },
    },
    {
      label: '收据摘要',
      value: 'receiptRemark',
      type: 'input',
      el: {
        clearable: true,
        placeholder: Vue.$receiptDes.remark,
        type: 'textarea',
      },
    },
  ],
  withdrawFieldList: [
    {
      label: '收费项',
      value: 'accountIdMulti',
      type: 'slot',
      required: true,
    },
    {
      label: '退款方式',
      value: 'refundWay',
      type: 'select',
      list: 'refundWayList',
      required: true,
      defaultProps: {
        label: 'label',
        value: 'value',
      },
      required: true,
    },
    {
      label: '备注',
      value: 'remark',
      type: 'input',
      el: {
        type: 'textarea',
        clearable: true,
      },
    },
  ],
  transferOtherRoomFieldList: [
    {
      label: '收费项',
      value: 'accountId',
      type: 'select',
      list: 'accountIdList',
      defaultProps: {
        label: 'accountName',
        value: 'accountId',
      },
      required: true,
      event: 'accountId',
    },
    {
      label: '账户余额',
      value: 'balance',
      type: 'input',
      required: true,
      el: {
        disabled: true,
      },
    },
    {
      label: '计费对象',
      value: 'chargeObj',
      type: 'slot',
      required: true,
    },
  ],
};
