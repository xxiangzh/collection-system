/*
 * @Author: your name
 * @Date: 2021-11-10 14:00:11
 * @LastEditTime: 2022-02-11 09:53:41
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \collection-system\src\views\rule\sporadic-collect\constant\columns.jsx
 */
import { OR } from '@/enums/commonEnum';

export const COLUMNS = [
  {
    label: '收费类别',
    prop: 'name',
    minWidth: 180,
    showOverflowTooltip: true,
    treeNode: true,
  },
  {
    label: '收费项编码',
    showOverflowTooltip: true,
    width: 120,
    render: (h, { row }) => <span>{row.code || '-'}</span>,
  },
  // {
  //   label: '计算精度',
  //   render: (h, { row }) => <span>{row.caLPrecision ?? '-'}</span>,
  //   width: 180,
  // },
  {
    label: '是否工单收费项',
    minWidth: 180,
    render: (h, { row }) => <span>{OR[row.isToIoc]?.label ?? '-'}</span>,
  },
  {
    label: '是否提成',
    minWidth: 180,
    render: (h, { row }) => <span>{OR[row.isDeduct]?.label ?? '-'}</span>,
  },
  {
    label: '是否押金',
    minWidth: 180,
    render: (h, { row }) => <span>{OR[row.isTemp]?.label ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '移动收费',
    minWidth: 180,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{OR[row.isMobile]?.label ?? '-'}</span>,
  },
  {
    label: '是否开具发票',
    minWidth: 180,
    render: (h, { row }) => <span>{OR[row.isInvoice]?.label ?? '-'}</span>,
  },
  {
    label: '是否启用',
    minWidth: 180,
    render: (h, { row }) => <span>{OR[row.isEnabled]?.label ?? '-'}</span>,
  },
  {
    label: '备注',
    minWidth: 200,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.description || '-'}</span>,
  },
];
