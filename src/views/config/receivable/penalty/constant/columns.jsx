import { NewDATE } from '@/enums/commonEnum';

export default {
  COLUMNS: [
    {
      title: '物业项目',
      field: 'projectName',
    },
    {
      title: '起计周期',
      field: 'startPeriodTypeText',
    },
    {
      title: '起计月份',
      field: 'startMonth',
      formatter: ({ cellValue }) => {
        return `第${cellValue}个月`;
      },
    },
    {
      title: '起计日期',
      field: 'startDate',
      formatter: ({ cellValue }) => {
        const [generateDate1, generateDate2] = cellValue ? cellValue.split(' ') : ['', ''];
        return `${NewDATE[`${generateDate1}`]?.label || ''} ${generateDate2 ?? ''}`;
      },
    },
    {
      title: '违约金基数',
      field: 'baseTypeText',
    },
    {
      title: '违约金结算周期',
      field: 'settleTypeText',
    },
  ],
};
