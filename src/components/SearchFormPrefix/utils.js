const formWidth = {
  medium: '240px',
  small: '180px',
  mini: '140px',
};
export const getFieldWidth = (item) => {
  if (['datetimerange', 'daterange', 'monthrange'].includes(item?.el?.type)) {
    return formWidth.medium;
  }

  if (item.type === 'date') {
    return formWidth.small;
  }

  if (['cascader', 'tree-select'].includes(item.type)) {
    return formWidth.medium;
  }

  if (item.type === 'select' && item.el.multiple) {
    return item.el['collapse-tags'] ? formWidth.small : formWidth.medium;
  }

  if (item.label?.length >= 5) return formWidth.small;

  return formWidth.mini;
};

export function addFieldWidth(fieldList) {
  return fieldList.map((i) => {
    return {
      ...i,
      el: {
        ...i?.el,
        style: {
          ...i?.el?.style,
          width: i?.el?.style?.width ?? getFieldWidth(i),
        },
      },
    };
  });
}
