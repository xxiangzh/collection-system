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
            value: Number(key),
          };
          break;
      }
    });
    return newObj;
  } else if (objType(data, 'Array') && data.length > 0) {
    data.forEach((item) => {
      const rest = keepRest ? item : {};
      newObj[item[alias.value]] = {
        label: item[alias.label],
        value: item[alias.value],
        ...rest,
      };
    });
    return newObj;
  } else {
    return newObj;
  }
}

export function downloadFile(res, fileName) {
  const { headers, data } = res;
  const blob = new Blob([data]);
  let FILE_NAME = '';

  if (fileName) {
    FILE_NAME = fileName;
  } else {
    const NAME = headers['content-disposition'].split(';')[1].split('filename=')[1];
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
}
