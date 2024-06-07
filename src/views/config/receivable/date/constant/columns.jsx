/*
 * @Author: your name
 * @Date: 2022-01-08 15:17:36
 * @LastEditTime: 2022-03-22 09:18:32
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \elm-secondaryg:\project\PC\collection-system\src\views\config\receivable\date\constant\columns.jsx
 */
import { DATE, AllDATE } from '@/enums/commonEnum';

export const COLUMNS = [
  {
    label: '物业项目',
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
  // {
  //   label: '账单日',
  //   prop: 'billDate',
  //   render: (h, { row }) => <span>{DATE[row.billDate]?.label}</span>,
  // },
  {
    label: '通知单推送日',
    prop: 'paymentNoticeDate',
    render: (h, { row }) => (
      <span>
        {row.paymentNoticeDate
          ?.split(',')
          .filter((_) => _?.trim())
          .map((v) => AllDATE[v].label)
          .join(',')}
      </span>
    ),
  },
  {
    label: '不计违约金天数',
    prop: 'penalExemptionDayNum',
    // render: (h, { row }) => <span>{DATE[row.paymentNoticeDate]?.label}</span>,
  },
  {
    label: '违约金结算周期',
    prop: 'penalSettlePeriodText',
    // render: (h, { row }) => <span>{DATE[row.payDate]?.label}</span>,
  },
  {
    label: '应收生成周期',
    prop: 'periodText',
    showOverflowTooltip: true,
  },
];
