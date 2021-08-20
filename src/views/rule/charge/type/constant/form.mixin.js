export default {
  data() {
    return {
      fieldList: [
        {
          label: '物业项目',
          value: 'projectId',
          type: 'select',
          list: 'proList',
          defaultProps: {
            label: 'label',
            value: 'value',
          },
          el: {
            clearable: true,
            filterable: true,
          },
        },
        {
          label: '上级收费类别',
          value: 'spaceParkId',
          type: 'select',
          list: 'parkList',
          defaultProps: {
            label: 'label',
            value: 'value',
          },
          el: {
            clearable: true,
            filterable: true,
          },
        },
        {
          label: '子收费类别名称',
          value: 'no',
          type: 'input',
          el: {
            clearable: true,
          },
        },
        {
          label: '子收费类别编码',
          value: 'businessType',
          type: 'select',
          list: 'bType',
          defaultProps: {
            label: 'label',
            value: 'value',
          },
          el: {
            clearable: true,
            filterable: true,
          },
        },
        {
          label: '违约金计算方案',
          value: 'ownerName',
          type: 'input',
          el: {
            clearable: true,
          },
        },
        {
          label: '是否允许托收',
          value: 'type',
          type: 'select',
          list: 'cType',
          defaultProps: {
            label: 'label',
            value: 'value',
          },
          el: {
            clearable: true,
            filterable: true,
          },
        },
        {
          label: '收费计算方式',
          value: 'price',
          type: 'input',
          el: {
            clearable: true,
            type: 'number',
            min: 0,
          },
        },
        {
          label: '是否阶梯单价',
          value: 'carNo',
          type: 'input',
          el: {
            clearable: true,
          },
        },
        {
          label: '计费单价',
          value: 'carNo',
          type: 'input',
          el: {
            clearable: true,
          },
        },
        {
          type: 'button',
          className: 'form-item--btns',
        },
      ],
      fieldList2: [
        {
          label: '是否开具发票',
          value: 'projectId',
          type: 'select',
          list: 'proList',
          defaultProps: {
            label: 'label',
            value: 'value',
          },
          el: {
            clearable: true,
            filterable: true,
          },
        },
        {
          label: '税收分类编码',
          value: 'projectId',
          type: 'select',
          list: 'proList',
          defaultProps: {
            label: 'label',
            value: 'value',
          },
          el: {
            clearable: true,
            filterable: true,
          },
        },
        {
          label: '发票税点',
          value: 'projectId',
          type: 'select',
          list: 'proList',
          defaultProps: {
            label: 'label',
            value: 'value',
          },
          el: {
            clearable: true,
            filterable: true,
          },
        },
        {
          label: '用量单位',
          value: 'projectId',
          type: 'select',
          list: 'proList',
          defaultProps: {
            label: 'label',
            value: 'value',
          },
          el: {
            clearable: true,
            filterable: true,
          },
        },
        {
          label: '备注说明',
          value: 'projectId',
          type: 'select',
          list: 'proList',
          defaultProps: {
            label: 'label',
            value: 'value',
          },
          el: {
            clearable: true,
            filterable: true,
          },
        },
      ],
    };
  },
};
