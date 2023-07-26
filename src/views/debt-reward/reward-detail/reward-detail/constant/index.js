export const REVOKE_STATUS = {
  true: {
    label: '已作废',
    value: true,
  },
  false: {
    label: '未作废',
    value: false,
  },
};

export const WITHDRAW_STATUS = {
  0: {
    label: '待提现',
    value: 0,
  },
  1: {
    label: '提现中',
    value: 1,
  },
  2: {
    label: '提现成功',
    value: 2,
  },
  3: {
    label: '提现失败',
    value: 3,
  },
};

export const VOID_TYPE = {
  WASTED: {
    label: '作废',
    value: 'WASTED',
  },
  RECOVERED: {
    label: '取消作废',
    value: 'RECOVERED',
  },
};
