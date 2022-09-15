let vm = null;
const sendThis = (_this) => {
  vm = _this;
};
const generateRender = function (h, checked, indeterminate) {
  let result = [];
  let nameStr = 'el-checkbox__input';
  checked && (nameStr += ' is-checked');
  indeterminate && (nameStr += ' is-indeterminate');
  result = [h('span', { class: nameStr }, [h('span', { class: 'el-checkbox__inner' })])];
  return result;
};
export default {
  name: 'forced',
  sendThis,
  // 序号
  index: {
    renderHeader: (h, { column }) => {
      return <span>{column.field || '#'}</span>;
    },
    // eslint-disable-next-line
    renderCell: (h, { row, column, seq }) => {
      let i = seq;
      const index = column.index;

      if (typeof index === 'number') {
        i = seq + index;
      } else if (typeof index === 'function') {
        i = index(seq);
      }
      return <div>{i}</div>;
    },
  },
  // 多选
  checkbox: {
    renderHeader: (h, { checked, indeterminate }) => {
      return h(
        'span',
        {
          class: 'el-checkbox__input',
          on: {
            click: () => {
              vm.$emit('checkAllClick');
            },
          },
        },
        generateRender(h, checked, indeterminate)
      );
    },
    renderCell: (h, { row, checked, indeterminate }) => {
      return h(
        'span',
        {
          class: 'custom-checkbox',
          on: {
            click: () => {
              vm.$emit('ccheckClick', row);
            },
          },
        },
        generateRender(h, checked, indeterminate)
      );
    },
  },
};
