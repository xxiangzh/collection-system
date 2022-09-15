import { OR } from '@/enums/commonEnum';
import { multipliedByHundred } from '@/utils/util';

let vm = null;
export const sendThis = (_this) => {
  vm = _this;
};

export const COLUMNS = [
  {
    label: '收费类别',
    prop: 'name',
    width: 180,
    showOverflowTooltip: true,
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
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{(row.feeRuleId === 4 && row.isLadderPrice ? row.priceString : row.price) ?? '-'}</span>,
    render: (h, { row }) => 
    (row.feeRuleId === 4 && row.isLadderPrice ? row.priceString : row.price)
    ? <el-popover placement="bottom" width="500" trigger="hover" on-show={() => vm.getPriceDetail(row)}>
        {row.show ? (
          <el-table data={row.table} class="table">
            <el-table-column property="priceSnapshot" label="计费单价"/>
            <el-table-column property="createBy" label="修改账号"/>
            <el-table-column property="createTime" label="保存时间" width="180"/>
          </el-table>
        ) : null}
        <el-button slot="reference" type="text">
          {row.feeRuleId === 4 && row.isLadderPrice ? row.priceString : row.price}
        </el-button>
      </el-popover> 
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
