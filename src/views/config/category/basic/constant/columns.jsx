import { OR } from '@/enums/commonEnum';
import { multipliedByHundred } from '@/utils/util';

export const COLUMNS = [
  {
    label: '收费类别',
    prop: 'name',
    showOverflowTooltip: true,
    treeNode: true,
  },
  {
    label: '收费项编码',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.code || '-'}</span>,
  },
  {
    label: '关联仪表',
    render: (h, { row }) => <span>{OR[row.isEnergy]?.label ?? '-'}</span>,
  },
  {
    label: '计费计算方式',
    render: (h, { row }) => <span>{row.feeRuleName ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '违约金比例',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.penaltyRatio !== undefined ? `${multipliedByHundred(row.penaltyRatio)}%` : '-'}</span>,
  },
  {
    label: '计费单价',
    render: (h, { row }) =>
      (row.isLadderPrice ? row.priceString : row.price) ? (
        <span>{row.isLadderPrice ? row.priceString : row.price}</span>
      ) : (
        <span>-</span>
      ),
  },
  {
    label: '是否允许托收',
    width: 180,
    render: (h, { row }) => <span>{OR[row.isCollection]?.label ?? '-'}</span>,
  },
  {
    label: '是否开具发票',
    render: (h, { row }) => <span>{OR[row.isInvoice]?.label ?? '-'}</span>,
  },
  {
    label: '是否启用',
    render: (h, { row }) => <span>{OR[row.isEnabled]?.label ?? '-'}</span>,
  },
  {
    label: '是否封存',
    render: (h, { row }) => <span>{row.state === 0 ? '是' : '否'}</span>,
  },
];
