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

export const TAXRATE = {
  0: {
    label: '0%',
    value: 0,
  },
  6: {
    label: '6%',
    value: 6,
  },
  9: {
    label: '9%',
    value: 9,
  },
  10: {
    label: '0%',
    value: 10,
  },
  13: {
    label: '13%',
    value: 13,
  },
  16: {
    label: '16%',
    value: 16,
  },
};

const UNITARR = ['户', '平方米', '立方米', '吨', '度', '升', '天', '天/平方米'];
let UNITOBJ = {};
UNITARR.forEach((i) => {
  UNITOBJ = {
    ...UNITOBJ,
    [i]: {
      label: i,
      value: i,
    },
  };
});
export const UNITLIST = UNITOBJ;
