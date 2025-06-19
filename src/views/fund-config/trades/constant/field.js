export const BASIC_FIELD_LIST = {
  reconChannel: {
    label: '对账渠道',
    value: 'reconChannel',
    type: 'select',
    list: 'reconChannelsList',
    event: 'selectReconChannel',
    required: true,
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      filterable: true,
      disabled: false,
    },
  },
  protocol: {
    label: '交互协议',
    value: 'protocol',
    type: 'input',
    required: true,
    show: false,
    el: {
      disabled: true,
    },
  },
  reconName: {
    label: '对账名称',
    value: 'reconName',
    type: 'input',
    required: true,
    el: {
      clearable: true,
    },
  },
  jobTime: {
    label: '对账每天执行时间',
    value: 'jobTime',
    type: 'time',
    required: true,
    el: {
      format: 'HH:mm',
      'value-format': 'HH:mm',
    },
  },
};
export const FTP_FIELD_LIST = {
  ftpAddress: {
    label: '服务器地址',
    value: 'ftpAddress',
    type: 'input',
    required: true,
    el: {
      clearable: true,
      maxlength: 200,
      style: 'width: 625px',
    },
  },
  ftpPort: {
    label: '端口',
    value: 'ftpPort',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  ftpUserName: {
    label: '账号',
    value: 'ftpUserName',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  ftpPassword: {
    label: '密码',
    value: 'ftpPassword',
    type: 'input',
    el: {
      clearable: true,
    },
  },
  ftpDir: {
    label: '文件目录',
    value: 'ftpDir',
    type: 'input',
    el: {
      clearable: true,
      maxlength: 200,
      placeholder: '请输入对接的文件目录',
    },
  },
};
export const HTTP_FIELD_LIST = {
  reconTypeText: {
    label: '请求方',
    value: 'reconTypeText',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  httpsApiAddress: {
    label: '接口地址',
    value: 'httpsApiAddress',
    type: 'input',
    required: true,
    el: {
      clearable: true,
      maxlength: 200,
      style: 'width: 625px',
    },
  },
};
