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
export const OR_0_1 = {
  1: {
    label: '是',
    value: 1,
  },
  0: {
    label: '否',
    value: 0,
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

const NewDATE = {};
for (let i = 1; i <= 28; i++) {
  NewDATE[i] = {
    label: `${i}日`,
    value: `${i}`,
  };
}
NewDATE['L-2'] = {
  label: `月底倒数第三天`,
  value: 'L-2',
};
NewDATE['L-1'] = {
  label: `月底倒数第二天`,
  value: 'L-1',
};
NewDATE.L = {
  label: `月底最后一天`,
  value: 'L',
};

export { NewDATE };

const AllDATE = {};
for (let i = 1; i <= 31; i++) {
  AllDATE[i] = {
    label: `${i}日`,
    value: `${i}`,
  };
}

export { AllDATE };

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

export const collectionTypes = {
  NORMAL: {
    label: '常规收款',
    value: 'NORMAL',
  },
  // MULTI: {
  //   label: '多经收款',
  //   value: 'MULTI',
  // },
  ODD: {
    label: '零星收款',
    value: 'ODD',
  },
};
export const parkCollectionTypes = {
  PARK_LOT: {
    label: '产权车位缴费',
    value: 'PARK_LOT',
  },
  CAR_CARD: {
    label: '月卡车缴费',
    value: 'CAR_CARD',
  },
  PARKING: {
    label: '临停车缴费',
    value: 'PARKING',
  },
  CHARGE_CAR: {
    label: '充值车缴费',
    value: 'CHARGE_CAR',
  },
};

export const customerStatusList = {
  true: {
    label: '生效中',
    value: true,
  },
  false: {
    label: '已失效',
    value: false,
  },
};

export const customerTypeList = {
  RENTER: {
    label: '租客',
    value: 'RENTER',
  },
  OWNER: {
    label: '业主',
    value: 'OWNER',
  },
};

// 精度枚举
export const Precision = {
  Reading: 4, // 抄表读数
};

// 星期
export const week = [
  {
    label: '周一',
    value: '2',
  },
  {
    label: '周二',
    value: '3',
  },
  {
    label: '周三',
    value: '4',
  },
  {
    label: '周四',
    value: '5',
  },
  {
    label: '周五',
    value: '6',
  },
  {
    label: '周六',
    value: '7',
  },
  {
    label: '周日',
    value: '1',
  },
];

// 催收减免方式
export const collectionReduceTypes = [
  {
    label: '最高减免比例',
    value: 'HIGHEST_RATIO',
  },
  {
    label: '按比例',
    value: 'RATIO',
  },
  // {
  //   label: '按输入额度',
  //   value: 'AMOUNT',
  // },
];

const YearList = [];
for (let i = new Date().getFullYear(); i >= 1900; i--) {
  YearList.push({
    label: `${i}`,
    value: `${i}`,
  });
}

const MonthList = [];
for (let i = 1; i <= 12; i++) {
  MonthList.push({
    label: `${i}月`,
    value: `${i}`,
  });
}

export { YearList, MonthList };

export const collectionStrategyTypes = {
  NORMAL: {
    label: '常规催收',
    value: 'NORMAL',
  },
  SPECIAL: {
    label: '专项催收',
    value: 'SPECIAL',
  },
};

export const receiptDes = {
  remark: '填写内容同步至电子收据',
  summary: '仅备注不在电子收据中显示',
};

export const validStatusList = {
  false: {
    label: '已作废',
    value: false,
  },
  true: {
    label: '未作废',
    value: true,
  },
};

export const chargeBusinessTypeList = {
  NORMAL: { label: '常规收款', value: 'NORMAL' },
  ODD: { label: '零星收款', value: 'ODD' },
  PARK: { label: '车场收款', value: 'PARK' },
};

export const payChannelList = {
  PAY_PING_PLUS_PLUS: { label: 'PING++', value: 'PAY_PING_PLUS_PLUS' },
  PAY_COMM_UNION: { label: '通联支付', value: 'PAY_COMM_UNION' },
  CCB_PAY: { label: '建行支付', value: 'CCB_PAY' },
  COL_COMMON_UNION: { label: '深圳通联', value: 'COL_COMMON_UNION' },
  COL_GUANGZHOU_UNION: { label: '广州银联', value: 'COL_GUANGZHOU_UNION' },
  COL_FINANCE_UNION: { label: '金融联', value: 'COL_FINANCE_UNION' },
  COL_OFFLINE_BANK: { label: '线下银行', value: 'COL_OFFLINE_BANK' },
  PAY_OTHER: { label: '其他', value: 'PAY_OTHER' },
  PAY_SUIXINGFU: { label: '随行付', value: 'PAY_SUIXINGFU' },
  PAY_KUAIQIAN: { label: '快钱支付', value: 'PAY_KUAIQIAN' },
};
