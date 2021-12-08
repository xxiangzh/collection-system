/*
 * @Author: your name
 * @Date: 2021-12-01 17:57:32
 * @LastEditTime: 2021-12-08 15:58:12
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \elm-secondaryg:\project\PC\collection-system\src\views\receivable\falsify\detail\constant\columns.jsx
 */
import { formatTime } from '@/utils/util.js';

export const COLUMNS = [
  {
    label: '物业收费项目',
    prop: 'projectName',
    showOverflowTooltip: true,
  },
  {
    label: '楼栋单元房间号',
    prop: 'chargeObjectName',
    showOverflowTooltip: true,
  },
  // {
  //   label: '来源单据',
  //   prop: 'receivableId',
  //   showOverflowTooltip: true,
  // },
  {
    label: '来源单据号',
    prop: 'penalSourceTypeText',
    showOverflowTooltip: true,
  },
  {
    label: '业主名称',
    prop: 'ownerName',
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    prop: 'customerName',
    showOverflowTooltip: true,
  },
  {
    label: '应收月份',
    prop: 'receivableDate',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{formatTime(row.receivableDate, '{y}-{m}')}</span>,
  },
  {
    label: '子收费类别',
    prop: 'productName',
    showOverflowTooltip: true,
  },
  {
    label: '违约基数',
    prop: 'amount',
    showOverflowTooltip: true,
  },
  {
    label: '违约天数',
    prop: 'penalDayNumber',
    showOverflowTooltip: true,
  },
  {
    label: '违约金额',
    prop: 'penalAmount',
    showOverflowTooltip: true,
  },
];
