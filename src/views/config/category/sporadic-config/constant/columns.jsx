/*
 * @Author: your name
 * @Date: 2021-11-10 14:00:11
 * @LastEditTime: 2021-12-23 17:24:17
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \collection-system\src\views\rule\sporadic-collect\constant\columns.jsx
 */
import { OR } from '@/enums/commonEnum';

export const COLUMNS = [
  {
    label: '收费类别',
    prop: 'name',
    width: 180,
    showOverflowTooltip: true,
  },
  {
    label: '编码',
    prop: 'code',
    showOverflowTooltip: true,
    width: 180,
  },
  // {
  //   label: '计算精度',
  //   render: (h, { row }) => <span>{row.caLPrecision ?? '-'}</span>,
  //   width: 180,
  // },
  {
    label: '是否提成',
    width: 180,
    render: (h, { row }) => <span>{OR[row.isDeduct]?.label ?? '-'}</span>,
  },
  {
    label: '临时收费',
    width: 180,
    render: (h, { row }) => <span>{OR[row.isTemp]?.label ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '移动收费',
    width: 180,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{OR[row.isMobile]?.label ?? '-'}</span>,
  },
  {
    label: '是否启用',
    width: 180,
    render: (h, { row }) => <span>{OR[row.isEnabled]?.label ?? '-'}</span>,
  },
  {
    label: '备注',
    width: 200,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.description ?? '-'}</span>,
    showOverflowTooltip: true
  },
];
