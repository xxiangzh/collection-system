export const isExternal = (path) => /^(https?:|mailto:|tel:)/.test(path);

/** 是否合法身份证号码 支持1/2代(15位/18位数字) */
export const isValidIdcard = (idcard) => isValidIdcard.pattern.test(idcard);
/** 身份证号码的正则表达式 */
isValidIdcard.pattern =
  /(^\d{8}(0\d|10|11|12)([0-2]\d|30|31)\d{3}$)|(^\d{6}(18|19|20)\d{2}(0[1-9]|10|11|12)([0-2]\d|30|31)\d{3}(\d|X|x)$)/;

/** 是否为合法手机号 */
export const isValidPhone = (password) => isValidPhone.pattern.test(password);
/** 手机号验证的正则表达式 */
isValidPhone.pattern = /^1[3-9]\d{9}$/;

/** 是否为数字 */
/** (0 | 正数 | 正小数 | 负数 | 负小数) */
export const isNum = (num) => isNum.pattern.test(num);
isNum.pattern = /^(0|[1-9][0-9]*|([1-9]\d*|0)\.\d*|\-(0|[1-9]([0-9]*)|)|\-(0|[1-9]([0-9]*))\.\d*)$/;
