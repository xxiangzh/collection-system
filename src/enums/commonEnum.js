export const OR = {
  true: {
    label: '是',
    value: true,
  },
  false: {
    label: '否',
    value: false,
  },
};

export const OR_BOOLEAN = {
  true: {
    label: '启用',
    value: true,
  },
  false: {
    label: '禁用',
    value: false,
  },
};

export const OR_NUM = {
  1: {
    label: '启用',
    value: 1,
    label_1: '是',
  },
  2: {
    label: '禁用',
    value: 0,
    label_1: '否',
  },
};

export const TAXRATE = {
  0: {
    label: '0%',
    value: 0,
  },
  6: {
    label: '6%',
    value: 0.06,
  },
  9: {
    label: '9%',
    value: 0.09,
  },
  10: {
    label: '10%',
    value: 0.1,
  },
  13: {
    label: '13%',
    value: 0.13,
  },
  16: {
    label: '16%',
    value: 0.16,
  },
};

const DATE = {};
for (let i = 1; i <= 28; i++) {
  DATE[i] = {
    label: `${i}日`,
    value: `${i}`,
  };
}
DATE.L = {
  label: `最后一天`,
  value: 'L',
};

export { DATE };

export const ISENABLEDLIST = {
  true: {
    label: '启用',
    value: true,
  },
  false: {
    label: '禁用',
    value: false,
  },
};

// export const EXAMINE_STATUS = {
//   CHECKED: {
//     label: '已审核',
//     value: true,
//   },
//   NOAPPROVE: {
//     label: '待审核',
//     value: false,
//   },
// };

export const PAY_CHANNEL = {
  CASH_MONEY: {
    label: '现金',
    value: 'CASH_MONEY',
  },
  TRANSFER: {
    label: '转账',
    value: 'TRANSFER',
  },
  PAY_PING_PLUS_PLUS: {
    label: '扫码支付',
    value: 'PAY_PING_PLUS_PLUS',
  },
  // CASH_CHINA_BANK_POS: {
  //   label: 'POS机支付',
  //   value: 'CASH_CHINA_BANK_POS',
  // },
  CHECK: {
    label: '支票',
    value: 'CHECK',
  },
  DERATE_POLICY: {
    label: '政策性减免',
    value: 'DERATE_POLICY',
  },
  DERATE_NON_POLICY: {
    label: '非政策性减免',
    value: 'DERATE_NON_POLICY',
  },
  TRANS_TO_DEVELOPER: {
    label: '转开发商',
    value: 'TRANS_TO_DEVELOPER',
  },
  TIANDING_PAY: {
    label: '移动支付',
    value: 'TIANDING_PAY',
  },
  TIANDING_BALANCE: {
    label: '余额支付',
    value: 'TIANDING_BALANCE',
  },
  TIANDING_PAYEE: {
    label: '田丁代付',
    value: 'TIANDING_PAYEE',
  },
  POS_WECHAT: {
    label: 'POS机-微信',
    value: 'POS_WECHAT',
  },
  POS_ALIPAY: {
    label: 'POS机-支付宝',
    value: 'POS_ALIPAY',
  },
  POS_SCAN: {
    label: 'POS机-刷卡',
    value: 'POS_SCAN',
  },
};
