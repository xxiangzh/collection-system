import { Precision } from '@/enums/commonEnum';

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
    label: '计费对象',
    value: 'spaceName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '仪表号',
    value: 'meterNo',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '仪表名称',
    value: 'meterName',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '倍率',
    value: 'meterMagnification',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    label: '上期读数',
    value: 'priorPeriodReading',
    type: 'inputNumber',
    event: 'priorPeriodReading',
    required: true,
    el: {
      precision: Precision.Reading,
      controls: false,
      min: 0,
      placeholder: '请输入上期读数',
    },
  },
  {
    label: '修改后上期读数',
    value: 'priorPeriodReadingNew',
    type: 'inputNumber',
    event: 'priorPeriodReadingNew',
    required: true,
    show: false,
    el: {
      precision: Precision.Reading,
      min: 0,
      controls: false,
      placeholder: '请输入修改后上期读数',
    },
  },
  {
    label: '本期读数',
    value: 'currentPeriodReading',
    type: 'inputNumber',
    event: 'currentPeriodReading',
    required: true,
    el: {
      precision: Precision.Reading,
      controls: false,
      min: 0,
      placeholder: '请输入本期读数',
    },
  },
  {
    label: '修改后本期读数',
    value: 'currentPeriodReadingNew',
    type: 'inputNumber',
    event: 'currentPeriodReadingNew',
    required: true,
    show: false,
    el: {
      precision: Precision.Reading,
      min: 0,
      controls: false,
      placeholder: '请输入修改后本期读数',
    },
  },
  // {
  //   label: '应收金额',
  //   value: 'receivableAmount',
  //   type: 'inputNumber',
  //   el: {
  //     precision: 2,
  //     controls: false,
  //     min: 0,
  //     placeholder: '请输入应收金额',
  //   },
  // },
  {
    label: '用量',
    value: 'periodUsage',
    type: 'inputNumber',
    el: {
      precision: Precision.Reading,
      controls: false,
      disabled: true,
    },
  },
  {
    label: '金额',
    value: 'amount',
    type: 'input',
    el: {
      disabled: true,
    },
  },
  {
    type: 'button',
    className: 'form-item--btns',
  },
];

export const BTN_LIST = [
  { label: '保存', type: 'primary', event: 'save' },
  { label: '取 消', event: 'cancel' },
];
