export const RULES = {};

export const FIELD_LIST = [
  {
    label: '物业项目',
    value: 'projectName	',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '楼栋单元号',
    value: 'receivableObjectNameNo',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '业主名称',
    value: 'chargeObjectNameNo',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '客户名称',
    value: 'ownerName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '子收费类别',
    value: 'productName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '应收月份',
    value: 'receivableDate',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '应收金额',
    value: 'amount',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '调整月份',
    value: 'newData',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '调整金额',
    value: 'amount',
    type: 'inputNumber',
    el: {
      disabled: true,
      precision: 2,
      controls: false,
    },
  },
  {
    label: '调整说明',
    value: 'description',
    type: 'input',
    el: {
      type: 'textarea',
      disabled: true,
      row: 5,
    },
  },
];
