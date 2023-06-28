const generateRender = function (h, checked, indeterminate, disabled) {
  let result = [];
  let nameStr = 'el-checkbox__input';
  checked && (nameStr += ' is-checked');
  indeterminate && (nameStr += ' is-indeterminate');
  disabled && (nameStr += ' is-disabled');
  result = [h('span', { class: nameStr }, [h('span', { class: 'el-checkbox__inner' })])];
  return result;
};
export default {
  name: 'forced',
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
    renderHeader(h, { checked, indeterminate, disabled }) {
      return h(
        'span',
        {
          class: 'el-checkbox__input',
          on: {
            click: () => {
              !disabled && this.$emit('checkAllClick');
            },
          },
        },
        generateRender(h, checked, indeterminate, disabled)
      );
    },
    renderCell(h, { row, checked, indeterminate, disabled }) {
      return h(
        'span',
        {
          class: 'custom-checkbox',
          on: {
            click: () => {
              !disabled && this.$emit('ccheckClick', row);
            },
          },
        },
        generateRender(h, checked, indeterminate, disabled)
      );
    },
  },
  // 单选
  radio: {
    renderHeader(h) {
      return h('span');
    },
    renderCell(h) {
      return h('span');
    },
  },
};
