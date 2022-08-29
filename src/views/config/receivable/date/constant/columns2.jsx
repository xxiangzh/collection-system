export const COLUMNS = [
  {
    title: '物业项目',
    field: 'projectName',
  },
  {
    title: '生成应收时间',
    field: 'generateTime',
    formatter: ({ cellValue }) => {
      return `${cellValue}日`;
    },
  },
  {
    title: '通知单推送日',
    field: 'paymentNoticeDate',
    formatter: ({ cellValue }) => {
      return `${cellValue}日`;
    },
  },
  {
    title: '不计违约金天数',
    field: 'penalExemptionDayNum',
  },
  {
    title: '违约金结算周期',
    field: 'penalSettlePeriodText',
  },
  {
    title: '应收生成周期',
    field: 'periodText',
  },
  {
    title: '操作',
    width: '100',
    cellRender: {
      name: 'changeClick',
    },
  },
];
