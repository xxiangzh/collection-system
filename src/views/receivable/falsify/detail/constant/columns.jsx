/*
 * @Author: your name
 * @Date: 2021-12-01 17:57:32
 * @LastEditTime: 2021-12-30 10:09:16
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \elm-secondaryg:\project\PC\collection-system\src\views\receivable\falsify\detail\constant\columns.jsx
 */
import { formatTime } from '@/utils/util.js';

export const COLUMNS = [
  {
    label: '物业项目',
    prop: 'projectName',
    fixed: 'left',
    width: '130',
    showOverflowTooltip: true,
  },
  {
    label: '收费对象',
    prop: 'chargeObjectName',
    fixed: 'left',
    width: '130',
    showOverflowTooltip: true,
  },
  // {
  //   label: '来源单据',
  //   prop: 'penalSourceTypeText',
  //   width: '100',
  //   showOverflowTooltip: true,
  // },
  // {
  //   label: '来源单据号',
  //   prop: 'penalSourceNo',
  //   width: '130',
  //   showOverflowTooltip: true,
  // },
  {
    label: '业主名称',
    prop: 'ownerName',
    width: '130',
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    prop: 'customerName',
    width: '130',
    showOverflowTooltip: true,
  },
  {
    label: '应收月份',
    width: '100',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{formatTime(row.receivableDate, '{y}-{m}')}</span>,
  },
  {
    label: '收费项',
    prop: 'productName',
    width: '130',
    showOverflowTooltip: true,
  },
  {
    label: '基本费',
    prop: 'productName',
    width: '100',
    showOverflowTooltip: true,
  },
  // {
  //   label: '违约基数',
  //   prop: 'amount',
  //   width: '90',
  //   showOverflowTooltip: true,
  // },
  {
    label: '开始时间',
    // prop: 'penalDayNumber',
    width: '90',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{`${formatTime(row.startDate, '{y}-{m}-{d}')}`}</span>,
  },
  {
    label: '终止时间',
    prop: 'penalDayNumber',
    width: '90',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{`${formatTime(row.endDate, '{y}-{m}-{d}')}`}</span>,
  },
  {
    label: '违约天数',
    prop: 'penalDayNumber',
    width: '90',
    showOverflowTooltip: true,
  },
  {
    label: '违约金额',
    prop: 'penalAmount',
    width: '100',
    showOverflowTooltip: true,
  },
  {
    label: '减免金额',
    prop: '',
    width: '100',
    showOverflowTooltip: true,
  },
  {
    label: '实际应缴',
    prop: '',
    width: '100',
    showOverflowTooltip: true,
  },
  {
    label: '状态',
    prop: '',
    width: '90',
    render: (h, { row }) => {
      switch (row.checkStatus) {
        case 'NOAPPROVE':
          row.collectionStatusText = '';
          break;
        case 'APPROVED':
          row.collectionStatusText = 'success';
          break;
        case 'REJECTED':
          row.collectionStatusText = 'error';
          break;
        default:
          break;
      }
      return <ElmBadge status={row.collectionStatusText} text={row.checkStatusText} />;
    },
  },
  // {
  //   label: '违约时段',
  //   prop: '',
  //   width: '200',
  //   render: (h, { row }) => (
  //     <span>{`${formatTime(row.startDate, '{y}-{m}-{d}')}~${formatTime(row.endDate, '{y}-{m}-{d}')}`}</span>
  //   ),
  //   showOverflowTooltip: true,
  // },
];
