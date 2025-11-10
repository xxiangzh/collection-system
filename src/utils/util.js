/* eslint-disable prefer-template */
import { Message, Loading } from 'element-ui';
import Big from 'big.js';
import userApi from '@/api/user';
/*
 * @Author: LenGxin
 * @Date: 2021-07-07 11:10:07
 * @Last Modified by: LenGxin
 * @Last Modified time: 2021-07-22 16:56:38
 * @Description: 公共库类
 */

/**
 * @name judgeType 类型判断
 * @name objType 类型判断处理
 * @param {*} data 判断的数据
 * @param {*} type 是不是该类型
 * @returns true or false
 * @author LenGxin
 */
export function judgeType(data) {
  return Object.prototype.toString.call(data);
}

export function objType(data, type) {
  return judgeType(data) === `[object ${type}]`;
}

/**
 * 深拷贝对象
 * @param {*} obj 拷贝的数据
 * @returns 返回拷贝的数据
 * @author LenGxin
 */
export function deepClone(obj) {
  const _toString = Object.prototype.toString;

  // null, undefined, non-object, function
  if (!obj || typeof obj !== 'object') {
    return obj;
  }

  // DOM Node
  if (obj.nodeType && 'cloneNode' in obj) {
    return obj.cloneNode(true);
  }

  // Date
  if (_toString.call(obj) === '[object Date]') {
    return new Date(obj.getTime());
  }

  // RegExp
  if (_toString.call(obj) === '[object RegExp]') {
    const flags = [];
    if (obj.global) {
      flags.push('g');
    }
    if (obj.multiline) {
      flags.push('m');
    }
    if (obj.ignoreCase) {
      flags.push('i');
    }

    return new RegExp(obj.source, flags.join(''));
  }

  const result = Array.isArray(obj) ? [] : obj.constructor ? new obj.constructor() : {};

  // for (const key in obj) {
  //   result[key] = deepClone(obj[key]);
  // }

  Object.keys(obj).forEach((key) => {
    result[key] = deepClone(obj[key]);
  });

  return result;
}

/**
 * 格式化对象的key value
 * @param {} data 格式化对象
 */
export function formatObj(data, alias = { label: 'label', value: 'value' }, keepRest = false) {
  const newObj = {};
  // 处理data数据
  if (objType(data, 'Object')) {
    Object.keys(data).forEach((key) => {
      // 如果value是
      switch (judgeType(data[key])) {
        // 对象
        case '[object Object]':
          newObj[key] = {
            ...data[key],
            value: key,
          };
          break;
        // 其他类型
        default:
          newObj[key] = {
            label: data[key],
            value: key,
          };
          // Number.isNaN(key / 1) ? key: Number(key)
          break;
      }
    });
    return newObj;
  } else if (objType(data, 'Array') && data.length > 0) {
    data.forEach((item) => {
      const rest = keepRest ? item : {};
      // value入参为数组，即value为多个 item[key] 拼接而成
      const newValue =
        objType(alias.value, 'Array') && alias.value.length > 0
          ? alias.value.reduce((pre, cur) => item[pre] + item[cur])
          : item[alias.value];
      // label入参为数组，即label为多个 item[key] 拼接而成
      const newLabel =
        objType(alias.label, 'Array') && alias.label.length > 0
          ? alias.label.reduce((pre, cur) => item[pre] + item[cur])
          : item[alias.label];

      if (!(objType(item, 'Array') || objType(item, 'Object'))) {
        // 当为纯数组时
        newObj[item] = {
          label: item,
          value: item,
          ...rest,
        };
      } else {
        newObj[newValue] = {
          label: newLabel,
          value: newValue,
          ...rest,
        };
      }
    });
    return newObj;
  } else {
    return newObj;
  }
}

export function downloadFile(res, fileName) {
  const { headers, data } = res;
  if (data.type === 'application/json') {
    const reader = new FileReader();
    reader.readAsText(data, 'utf-8');
    reader.onload = function () {
      const msg = JSON.parse(reader.result) || '下载失败';
      Message.error(msg);
    };
    return;
  }
  const blob = new Blob([data]);
  let FILE_NAME = '';

  if (fileName) {
    FILE_NAME = fileName;
  } else {
    const NAME = headers?.['content-disposition'].split(';')[1].split('filename=')[1];
    FILE_NAME = decodeURIComponent(NAME);
  }

  if (window.navigator.msSaveOrOpenBlob) {
    navigator.msSaveBlob(blob, FILE_NAME);
  } else {
    const link = document.createElement('a');
    link.download = FILE_NAME;
    link.style.display = 'none';
    link.href = window.URL.createObjectURL(blob);
    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
  }
  // 下载文件成功不提示
  // Message.success('下载成功');
}

/**
 * 格式化时间
 * @param time 标准时间或时间戳
 * @param cFormat 转化格式
 */
export function formatTime(time, cFormat) {
  let Ntime = time;
  if (arguments.length === 0 || !Ntime) {
    return null;
  }
  const format = cFormat || '{y}-{m}-{d} {h}:{i}:{s}';
  let date;
  if (typeof Ntime === 'object') {
    date = Ntime;
  } else {
    if (typeof Ntime === 'string' && /^[0-9]+$/.test(Ntime)) {
      Ntime = parseInt(Ntime, 10);
    }
    if (typeof Ntime === 'number' && Ntime.toString().length === 10) {
      Ntime *= 1000;
    }
    // ios解析new Date('yyyy-mm-dd') 时间会报NAN, 解决方案办法-换成/
    // if (typeof Ntime === 'string' && Ntime.indexOf('-') > 0) {
    //   Ntime = Ntime.replace(/-/g, '/');
    // }
    date = new Date(Ntime) || new Date(Ntime.replace(/-/g, '/'));
  }
  const formatAll = {
    y: date.getFullYear(),
    m: date.getMonth() + 1,
    d: date.getDate(),
    h: date.getHours(),
    i: date.getMinutes(),
    s: date.getSeconds(),
    a: date.getDay(),
  };
  const timeStr = format.replace(/{(y|m|d|h|i|s|a)+}/g, (result, key) => {
    let value = formatAll[key];
    if (key === 'a') {
      return ['日', '一', '二', '三', '四', '五', '六'][value];
    }
    if (result.length > 0 && value < 10) {
      value = `0${value}`;
    }
    return value || 0;
  });
  return timeStr;
}

// isEmpty：检查 value 是否为空
export function isEmpty(val) {
  // null or undefined
  if (val == null || val === '') return true;

  if (typeof val === 'boolean') return false;

  if (typeof val === 'number') return !val;

  if (val instanceof Error) return val.message === '';

  switch (Object.prototype.toString.call(val)) {
    // String or Array
    case '[object String]':
    case '[object Array]':
      return !val.length;

    // Map or Set or File
    case '[object File]':
    case '[object Map]':
    case '[object Set]': {
      return !val.size;
    }
    // Plain Object
    case '[object Object]': {
      return !Object.keys(val).length;
    }
    default:
      break;
  }

  return false;
}

// 获取每个月的天数，这里要注意一下闰年的2月
export const getMonthDays = function (y, m) {
  const aMonthDays = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (m === 2 && (y % 400 === 0 || (y % 4 === 0 && y % 100 !== 0))) {
    return 29;
  }
  return aMonthDays[m];
};

/**
 * 计算两个日期之间的天数，转化成年月天，包含本天
 * @param date1 开始时间
 * @param date2 结束时间
 * @param formatArr 输出文字格式
 */
export function diffDate(date1, date2, formatArr = ['年', '个月', '天']) {
  const begin = new Date(date1);
  const end = new Date(date2);

  // 分别取二个日期的年、月、日值
  const d1 = begin.getDate();
  const m1 = begin.getMonth() + 1;
  const y1 = begin.getFullYear();
  const d2 = end.getDate();
  const m2 = end.getMonth() + 1;
  const y2 = end.getFullYear();

  let m;
  let d;
  let tmpM = 0;
  let tmpY = 0;
  const tYear = m2 - 1 === 0 ? y2 - 1 : y2;
  const tMonth = m2 - 1 === 0 ? 12 : m2 - 1;

  // 计算日，不足时向月份借
  if (d2 >= d1) {
    d = d2 - d1 + 1;
  } else {
    tmpM = -1;
    d = getMonthDays(tYear, tMonth) + d2 - d1 + 1;
  }

  // 计算月，不足时向年份借
  if (m2 + tmpM >= m1) {
    m = m2 + tmpM - m1;
  } else {
    tmpY = -1;
    m = 12 + m2 + tmpM - m1;
  }

  // 计算年
  const y = y2 + tmpY - y1 > 0 ? y2 + tmpY - y1 : 0;

  // 如果天数刚好等于结束日期的月数，亦或者起止号数相差1
  if ((d1 === 1 && d === getMonthDays(y2, m2)) || d1 - d2 === 1) {
    d = 0;
    m += 1;
  }

  // 拼接距离字符串
  let str = '';
  if (y > 0) {
    str += y + formatArr[0];
  }
  if (m > 0) {
    str += m + formatArr[1];
  }
  if (d > 0) {
    str += d + formatArr[2];
  }
  if (begin.getTime() === end.getTime()) {
    d = 1;
    str = 1 + formatArr[2];
  }
  // 完整输出
  return {
    y,
    m,
    d,
    str,
    dayCount: parseInt((end.getTime() - begin.getTime()) / (1000 * 60 * 60 * 24) + 1, 10),
  };
}

/**
 * 表格总计累加
 * @param param 表格的参数，包括栏目和数据
 * @param propArr 需要显示的字段数组
 * @param sumText 总计行的title
 */
export function getSummaries(param, propArr, sumText = '总计') {
  const { columns, data } = param;
  const sums = [];
  columns.forEach((column, index) => {
    if (index === 0) {
      sums[index] = sumText;
      return;
    }
    if (!propArr.includes(column.property)) return;
    const values = data.map((item) => Number(item[column.property] === '-' ? 0 : item[column.property]));
    if (values.length === 0) return;
    sums[index] = values.reduce((pv, cv) => pv + cv);
    sums[index] = Number.isNaN(sums[index]) ? Number(0).toFixed(2) : sums[index].toFixed(2);
  });
  return sums;
}

// 获取client IP
export async function getClientIP() {
  const IP = await userApi.getClientIP();
  console.log(IP);
}

// 除以100保留两位小数点
export function divideByHundred(str) {
  let floatVal = parseFloat(str);
  // eslint-disable-next-line no-restricted-globals
  if (isNaN(floatVal)) {
    return 0;
  }
  floatVal = Math.round(str * 100) / 10000;
  let strVal = floatVal.toString();
  let searchVal = strVal.indexOf('.');
  if (searchVal < 0) {
    searchVal = strVal.length;
    strVal += '.';
  }
  while (strVal.length <= searchVal + 4) {
    strVal += '0';
  }
  return parseFloat(strVal);
}

// 乘以100保留两位小数点
export function multipliedByHundred(str) {
  let floatVal = parseFloat(str);
  // eslint-disable-next-line no-restricted-globals
  if (isNaN(floatVal)) {
    return 0;
  }
  floatVal = Math.round(str * 10000) / 100;
  let strVal = floatVal.toString();
  let searchVal = strVal.indexOf('.');
  if (searchVal < 0) {
    searchVal = strVal.length;
    strVal += '.';
  }
  while (strVal.length <= searchVal + 2) {
    strVal += '0';
  }
  return parseFloat(strVal);
}

/**
 * 保留小数点后 d 位，并四舍五入后返回
 * @param num 需要改变的值
 * @param D 位数
 *
 * @return 返回值，String，计算时需自行转换
 */
export function numberToFixed(num, D) {
  let s = `${num}`;
  let d = D;
  if (!d) d = 0;
  if (s.indexOf('.') === -1) s += '.';
  s += new Array(d + 1).join('0');
  if (new RegExp(`^(-|\\+)?(\\d+(\\.\\d{0,${d + 1}})?)\\d*$`).test(s)) {
    s = `0${RegExp.$2}`;
    const pm = RegExp.$1;
    let a = RegExp.$3.length;
    let b = true;
    if (a === d + 2) {
      a = s.match(/\d/g);
      if (parseInt(a[a.length - 1], 10) > 4) {
        for (let i = a.length - 2; i >= 0; i--) {
          a[i] = parseInt(a[i], 10) + 1;
          if (a[i] === 10) {
            a[i] = 0;
            b = i !== 1;
          } else break;
        }
      }
      s = a.join('').replace(new RegExp(`(\\d+)(\\d{${d}})\\d$`), '$1.$2');
    }
    if (b) s = s.substring(1);
    let final = (pm + s).replace(/\.$/, '');
    if (d > final.split('.')[1].length) {
      const times = d - final.split('.')[1].length;
      for (let i = 0; i < times; i++) {
        final += '0';
      }
    }
    return final;
  }
  return num;
}

/**
 * 保留小数点后 d 位返回
 * @param num 需要改变的值
 * @param d 位数
 * @param type 类型：+ 只支持正数， +- 支持正负数
 * @param len 整数位长度
 *
 * @return 返回值，String，计算时需自行转换
 */
export function formatDecimal(num, d, type = '+-', len = 9) {
  let reg;
  let finalNum = `${num}`;
  const isPoint = finalNum.indexOf('.') !== -1;
  const finalLen = finalNum.indexOf('-') !== -1 ? len + 1 : len;
  finalNum = isPoint
    ? [finalNum.split('.')[0].substring(0, finalLen), finalNum.split('.')[1]].join('.')
    : finalNum.substring(0, finalLen);
  switch (type) {
    case '+':
      reg = new RegExp(`^\\d*(\\.?\\d{0,${d}})`, 'g');
      break;
    case '+-':
      reg = new RegExp(`^(-\\d|\\d)*(\\.?\\d{0,${d}})`, 'g');
      break;
    default:
      break;
  }
  return finalNum.match(reg)[0];
}

// 防抖
export function debounce(func, time = 300) {
  let timer = null;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func.apply(this, args);
    }, time);
  };
}

/**
 * 保留金额后 d 位，大于d位后的统一向前进一
 * @param money 需要改变的值
 * @param d 位数
 *
 * @return 返回值，Number
 */
export function formatPrice(money, d) {
  let formatNum = formatDecimal(money, d);
  const num = `${money}`;
  if (formatNum.indexOf('.') !== -1 && num.split('.')[1].length > d && Number(num.split('.')[1].substring(d)) > 0) {
    formatNum = formatDecimal(
      Big(formatNum + '' === '' ? 0 : Number.isNaN(Number(formatNum)) || !formatNum ? 0 : formatNum)
        .add(1 / 10 ** d)
        .toNumber(),
      d
    );
  }
  return Number(formatNum);
}

/**
 * 从source中找出第一个含有target中的元素
 * @param source 所有路由
 * @param target 目标路由
 *
 * @return 返回值，第一个找到的target路由
 */

export function findFirstTarget(source, target) {
  const allPathList = [];
  const getPath = (list, level) => {
    list.forEach((item) => {
      if (item.children) {
        getPath(item.children, level + 1);
        if (level === 3 && item.nodeType === 'MODUL') {
          allPathList.push(item.path);
        }
      } else {
        allPathList.push(item.path);
      }
    });
  };
  getPath(source, 1);
  const path = allPathList.find((item) => {
    return target.some((t) => item === t);
  });
  return path || '/error-page/403';
}

/**
 * 执行beforeFun回调后，延迟time秒后执行afterFun
 * @param beforeFun loading中执行的操作
 * @param afterFun 回调后的操作
 * @param time 延迟秒数
 * @param showTip 是否显示提示ß
 *
 */
export async function loadingFun(beforeFun, afterFun, time = 3000, showTip = true) {
  const loading = Loading.service({
    lock: true,
    text: '处理中，请稍等',
    background: 'rgba(0, 0, 0, 0)',
    fullscreen: true,
  });
  try {
    await beforeFun();
    setTimeout(async () => {
      await afterFun();
      loading.close();
      showTip && Message.success('操作成功');
    }, time);
  } catch (error) {
    loading.close();
  }
}

export function prefixUrlsObj(target, prefix) {
  for (const key in target) {
    if (Object.hasOwnProperty.call(target, key)) {
      const url = target[key];
      target[key] = prefix + (prefix.endsWith('/') || url.startsWith('/') ? '' : '/') + url;
    }
  }
  return target;
}

export function arrayToTree(items, idKey = 'id', parentIdKey = 'parentId') {
  const lookup = {};
  const roots = [];
  items.forEach((item) => {
    lookup[item[idKey]] = { ...item };
  });
  items.forEach((item) => {
    const parentId = item[parentIdKey];
    if (parentId in lookup) {
      lookup[parentId].children = lookup[parentId].children || [];
      lookup[parentId].children.push(lookup[item[idKey]]);
    } else {
      roots.push(lookup[item[idKey]]);
    }
  });
  return roots;
}
