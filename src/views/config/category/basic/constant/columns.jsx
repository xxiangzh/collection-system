import { OR } from '@/enums/commonEnum';
import { multipliedByHundred } from '@/utils/util';

export const COLUMNS = [
  {
    label: '收费类别',
    prop: 'name',
    width: 180,
    showOverflowTooltip: true,
    treeNode: true,
  },
  {
    label: '收费项编码',
    showOverflowTooltip: true,
    width: 130,
    render: (h, { row }) => <span>{row.code || '-'}</span>,
  },
  {
    label: '关联仪表',
    render: (h, { row }) => <span>{OR[row.isEnergy]?.label ?? '-'}</span>,
  },
  {
    label: '计费计算方式',
    width: 180,
    render: (h, { row }) => <span>{row.feeRuleName ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '违约金比例',
    width: 180,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.penaltyRatio !== undefined ? `${multipliedByHundred(row.penaltyRatio)}%` : '-'}</span>,
  },
  {
    label: '计费单价',
    width: 100,
    render: (h, { row }) => 
      (row.isLadderPrice ? row.priceString : row.price)
        ? <span>{row.isLadderPrice ? row.priceString : row.price}</span>
        : <span>-</span>
  },
  {
    label: '是否允许托收',
    width: 180,
    render: (h, { row }) => <span>{OR[row.isCollection]?.label ?? '-'}</span>,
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
];
