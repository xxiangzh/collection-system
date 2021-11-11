import { DATE } from '@/enums/commonEnum';

export const COLUMNS = [
  {
    label: '物业收费项目',
    prop: 'projectName',
    showOverflowTooltip: true,
  },
  {
    label: '生成应收时间',
    prop: 'generateTime',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      const [generateDate, generateTime] = row.generateTime ? row.generateTime.split(' ') : ['', ''];
      return (
        <span>
          {DATE[generateDate]?.label} {generateTime}
        </span>
      );
    },
  },
  {
    label: '账单日',
    prop: 'billDate',
    render: (h, { row }) => <span>{DATE[row.billDate]?.label}</span>,
  },
  {
    label: '缴费日',
    prop: 'payDate',
    render: (h, { row }) => <span>{DATE[row.payDate]?.label}</span>,
  },
  {
    label: '结算周期',
    prop: 'periodText',
    showOverflowTooltip: true,
  },
];
