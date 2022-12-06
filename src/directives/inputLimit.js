/**
 * 限制输入框只能输入n为小数
 */
import Vue from 'vue';
import Big from 'big.js';
import { formatDecimal } from '@/utils/util';
import { isNum } from '@/utils/validate';

const inputLimit = Vue.directive('inputLimit', {
  bind(el, binding) {
    let flag = true;
    const defaultObj = { limit: 99999999999, type: '+-', min: '', max: '' };
    const { limit, type, min, max } = { ...defaultObj, ...binding.value };
    const target = el instanceof HTMLInputElement ? el : el.querySelector('input');
    target.addEventListener('compositionstart', () => {
      flag = false;
    });
    target.addEventListener('compositionend', () => {
      flag = true;
    });
    target.addEventListener('input', (e) => {
      if (flag) {
        if (e.target.value === '' || e.target.value === '.') {
          e.target.value = '';
        } else if (
          e.target.value.lastIndexOf('-') === e.target.value.indexOf('-') &&
          e.target.value.lastIndexOf('.') === e.target.value.indexOf('.') &&
          e.target.value.lastIndexOf('.') !== 1 &&
          Number.isNaN(Number(e.target.value))
        ) {
          e.target.value = type === '+-' ? e.target.value.replace(/[^\-?\d.]/g, '') : formatDecimal(e.target.value, limit, type);
        } else if (isNum(e.target.value)) {
          e.target.value = formatDecimal(e.target.value, limit, type);
        } else if (e.target.value.indexOf('.') === -1 && Number(e.target.value) === 0) {
          e.target.value = e.target.value.indexOf('-') === -1 ? 0 : '-0';
        } else if (e.target.value.indexOf('.') !== -1 && e.target.value.split('.')[0].length === 0) {
          e.target.value = '';
        } else if (isNum(Number(e.target.value)) && e.target.value.indexOf('.') === -1) {
          e.target.value = Number(e.target.value);
        } else {
          // e.target.value = e.target.value.replace(/[^\-?\d.]/g,'');
          e.target.value = formatDecimal(e.target.value, limit, type);
        }
      }
      setTimeout(function () {
        e.target && e.target.dispatchEvent(new Event('input')); // 手动更新v-model值
      }, 0);
    });
    target.addEventListener('blur', (e) => {
      if (flag) {
        if (e.target.value === '-' || e.target.value === '.') {
          e.target.value = '';
        } else if (e.target.value === '-0') {
          e.target.value = 0;
        } else if (e.target.value.indexOf('.') !== -1 && e.target.value.split('.')[1].length === 0) {
          /* eslint-disable prefer-destructuring */
          e.target.value = e.target.value.split('.')[0];
        }

        if (
          min !== '' &&
          e.target.value !== '' &&
          !Number.isNaN(Number(min)) &&
          !Number.isNaN(Number(e.target.value)) &&
          Big(min).minus(Number(e.target.value)).toNumber() > 0
        ) {
          e.target.value = min;
        }
        if (
          max !== '' &&
          e.target.value !== '' &&
          !Number.isNaN(Number(max)) &&
          !Number.isNaN(Number(e.target.value)) &&
          Big(max).minus(Number(e.target.value)).toNumber() < 0
        ) {
          e.target.value = max;
        }

        setTimeout(function () {
          e.target && e.target.dispatchEvent(new Event('input')); // 手动更新v-model值
        }, 0);
      }
    });
  },
});

export default inputLimit;
