export const FIELD_LIST_BASIC_MESSAGE = [
  {
    label: '合同名称',
    value: 'contractName',
    type: 'input',
    required: true,
    el: {
      clearable: true,
      maxlength: 49
    },
  },
  {
    label: '物业项目',
    value: 'projectId',
    type: 'select',
    required: true,
    list: 'projectList',
    event: 'projectId',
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
    label: '乙方',
    value: 'renterId',
    type: 'slot',
    required: true,
  },
  {
    label: '所属行业',
    value: 'renterIndustry',
    type: 'select',
    list: 'industryList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '联系电话',
    value: 'renterMobile',
    type: 'input',
    el: {
      clearable: true,
      type: 'number'
    },
  },
  {
    label: '证件类型',
    value: 'renterCertType',
    type: 'select',
    list: 'idTypeList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
    },
  },
  {
    label: '证件号码',
    value: 'renterCertNo',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '证件地址',
    value: 'renterCertAddress',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '合同签订日期',
    value: 'agreeDate',
    type: 'date',
    el: {
      valueFormat: 'yyyy-MM-dd HH:mm:ss',
    },
  },
  {
    label: '合同起止日期',
    value: 'startEndDate',
    type: 'slot',
    required: true,
  },
  {
    label: '合同到期提醒',
    value: 'remindDays',
    type: 'input',
    slot: 'append',
    slotName: '天',
    required: true,
    el: {
      clearable: true,
      type: 'number',
    },
  },
  {
    label: '备注',
    value: 'remark',
    type: 'input',
    className: 'remark',
    el: {
      type: 'textarea',
      'show-word-limit': true,
      maxlength: '127',
      clearable: true,
    },
  },
  {
    label: '相关附件',
    value: 'attachmentUrls',
    type: 'slot',
  },
]
export const FIELD_LIST_DETAIL_MESSAGE = [
  {
    label: '合同编号',
    value: 'contractNo',
    type: 'input',
    required: true,
    el: {
      clearable: true,
      maxlength: 19
    },
  },
  {
    label: '业务员',
    value: 'businessEmployeeName',
    type: 'slot',
  },
  {
    label: '甲方公司',
    value: 'partaCompanyName',
    type: 'input',
    required: true,
    el: {
      clearable: true,
      // disabled: true
    },
  },
  {
    label: '交租周期',
    value: 'rentCycle',
    type: 'input',
    slot: 'append',
    slotName: '个月',
    required: true,
    el: {
      clearable: true,
      type: 'number'
    },
  },
  {
    label: '交租日期',
    value: 'rentDateMonth',
    type: 'slot',
  },
  {
    label: '开始计算违约金',
    value: 'penalExceedDays',
    type: 'slot',
    required: true,
  },
  // {
  //   label: '自动续约',
  //   value: 'isAutoRenew',
  //   type: 'select',
  //   list: 'autoRenewList',
  //   event: 'isAutoRenew',
  //   defaultProps: {
  //     label: 'label',
  //     value: 'value',
  //   },
  //   el: {
  //     clearable: true,
  //     type: 'number'
  //   },
  // },
]
export const FIELD_LIST_BANK_COLLECTION = [
  {
    label: '开户银行',
    value: 'collectionBankId',
    type: 'select',
    required: true,
    list: 'bankList',
    event: 'collectionBankId',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      filterable: true
    },
  },
  {
    label: '银行代码',
    value: 'collectionBankCode',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '银行账户',
    value: 'collectionBankAccountNo',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '开户名称',
    value: 'collectionBankAccountName',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '协议号',
    value: 'collectionProtocolNo',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
]
export const FIELD_LIST_GENERAL_INVOICE = [
  {
    label: '纳税人名称',
    value: 'invoiceTitle',
    type: 'input',
    required: true,
    el: {
      clearable: true,
      placeholder: '请输入个人或者公司抬头'
    },
  },
  {
    label: '纳税人识别号',
    value: 'invoiceTaxIdNo',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
]
export const FIELD_LIST_SPECIAL_INVOICE = [
  {
    label: '户名',
    value: 'invoiceBankAccountName',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '开户银行',
    value: 'invoiceBankName',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '开户行账号',
    value: 'invoiceBankAccountNo',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '地址',
    value: 'invoiceAddress',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '联系电话',
    value: 'invoicePhone',
    type: 'input',
    required: true,
    el: {
      clearable: true,
      type: 'number'
    },
  },
  {
    label: '附件图片',
    value: 'invoiceAttachmentUrls',
    type: 'slot',
  },
]
export const FIELD_LIST_RENTER = [
  {
    label: '租客姓名',
    value: 'name',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '租客类型',
    value: 'type',
    type: 'select',
    list: 'tenantType',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      filterable: true,
    },
  },
  {
    label: '手机号',
    value: 'mobile',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  {
    label: '证件类型',
    value: 'certType',
    type: 'select',
    list: 'idTypeList',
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
    label: '证件号码',
    value: 'certNo',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  {
    label: '证件地址',
    value: 'renterCertAddress',
    type: 'input',
    el: {
      clearable: true,
    },
  },
]
export const CALCULATE_WAY = [
  {
    label: '单价',
    value: 4
  },
  {
    label: '总价',
    value: 1
  },
  {
    label: '阶梯计价',
    value: 5
  },
]