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

export const moreLessThanNum = (
  rule,
  value,
  callback,
  { max = 100000000, min = null, moreThanNum = null, lessThanNum = null, label = '' }
) => {
  if ((max || max === 0) && Number(value) > max) {
    callback(new Error(`${label}不能大于${max}`));
  } else if ((min || min === 0) && Number(value) < min) {
    callback(new Error(`${label}不能小于${min}`));
  } else if ((moreThanNum || moreThanNum === 0) && !(Number(value) > moreThanNum)) {
    callback(new Error(`${label}必须大于${moreThanNum}`));
  } else if ((lessThanNum || lessThanNum === 0) && !(Number(value) < lessThanNum)) {
    callback(new Error(`${label}必须小于${lessThanNum}`));
  } else {
    callback();
  }
};

// 新能原车牌校验
function _isEnergyNumber(str) {
  return /\W[A-Z][0-9A-HJK][0-9A-Z]\d{3}[0-9A-HJK]/.test(str);
}
// 普通车牌校验
function isLicenseNo(str) {
  return /(^[\u4E00-\u9FA5]{1}[A-Z0-9]{6}$)|(^[A-Z]{2}[A-Z0-9]{2}[A-Z0-9\u4E00-\u9FA5]{1}[A-Z0-9]{4}$)|(^[\u4E00-\u9FA5]{1}[A-Z0-9]{5}[挂学警军港澳]{1}$)|(^[A-Z]{2}[0-9]{5}$)|(^(08|38){1}[A-Z0-9]{4}[A-Z0-9挂学警军港澳]{1}$)/.test(
    str
  );
}
// 新能原车牌校验
export const isValidPlateNo = (rule, value, callback) => {
  console.log();
  if (value.length === 8 && !_isEnergyNumber(value)) {
    // 非新能源车牌校验
    callback(new Error('非新能源车牌，请重新输入！'));
  } else if ((value.length === 7 && !isLicenseNo(value)) || value.length < 7 || value.length > 8) {
    // 普通车牌校验
    callback(new Error('车牌输入有误，请重新输入！'));
  } else {
    callback();
  }
};
