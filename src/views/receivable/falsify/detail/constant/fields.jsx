import { OR } from '@/enums/commonEnum';

export const RULES = {};

export const FIELD_LIST = [
  {
    label: '物业项目',
    value: 'projectName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '物业项目',
    value: 'buildingId',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '违约明细单号',
    value: 'buildingId',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '违约时段',
    value: 'buildingId',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '违约天数',
    value: 'buildingId',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '违约金额',
    value: 'buildingId',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '关联对象',
    value: 'chargeObjectText',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '减免金额',
    value: 'chargeObjectText',
    type: 'input',
    required: true,
    el: {
      disabled: false,
    },
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];
export const BTN_LIST = [
  { label: '提 交', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];

export const TYPE_COLUMNS = [
  {
    label: '是否托收',
    prop: 'isCollection',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      const label = OR[row.isCollection]?.label ?? '';
      return row.editStatus ? <el-input size="mini" v-model={label} disabled /> : <span>{label}</span>;
    },
  },
  {
    label: '违约金比例',
    prop: 'penaltyRatio',
    // render: (h, { row }) => {
    //   const label = TAXRATE[row.penaltyRatio]?.label ?? '';
    //   return row.editStatus ? <el-input size="mini" v-model={label} disabled /> : <span>{label}</span>;
    // },
  },
  {
    label: '计费方式',
    prop: 'feeRuleName',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return row.editStatus ? <el-input size="mini" v-model={row.feeRuleName} disabled /> : <span>{row.feeRuleName}</span>;
    },
  },
  {
    label: '计费单价',
    prop: 'price',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return row.editStatus ? <el-input size="mini" v-model={row.price} disabled /> : <span>{row.price}</span>;
    },
  },
  {
    label: '倍率',
    prop: 'magnification',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return row.editStatus ? <el-input size="mini" v-model={row.magnification} disabled /> : <span>{row.magnification}</span>;
    },
  },
];
