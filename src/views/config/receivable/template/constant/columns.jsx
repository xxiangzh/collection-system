import ElmBadge from '@/components/Elm-badge/index.vue';
import ElmPopover from '@/components/Elm-popover/index.vue';

let vm = null;
const sendThis = (_this) => {
  vm = _this;
};

export default {
  sendThis,
  COLUMNS: [
    {
      label: '模板类型',
      prop: 'projectName',
      fixed: 'left',
      width: '150px',
      showOverflowTooltip: true,
    },
    {
      label: '模板名称',
      width: '180px',
      fixed: 'left',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.no ?? '-'}</span>,
    },
    {
      label: '模板编号',
      prop: 'businessTypeText',
      width: '120px',
      render: (h, { row }) => <span>{row.businessTypeText ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '创建人',
      prop: 'chargeObjectName',
      width: '120px',
      render: (h, { row }) => <span>{row.chargeObjectName ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '启用状态',
      prop: 'customerName',
      width: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => {
        if (row.customerName) {
          return (
            <div>
              <span>{row.customerName}</span>&nbsp;
              <el-popover trigger="hover">
                <el-table data={[{ name: row.customerName, phone: row.customerMobile }]}>
                  <el-table-column width="130" show-overflow-tooltip property="name" label="客户名称"></el-table-column>
                  <el-table-column width="120" property="phone" label="手机号"></el-table-column>
                </el-table>
                <i class="el-icon-tickets pointer" slot="reference"></i>
              </el-popover>
            </div>
          );
        } else {
          return <div>-</div>;
        }
      },
    },
    {
      label: '创建时间',
      width: '150px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.amount ?? '-'}</span>,
    },
    {
      label: '启用时间',
      width: '150px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.payChannelText ?? '-'}</span>,
    },
    {
      label: '禁用时间',
      width: '150px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.chargeEmployeeName ?? '-'}</span>,
    },
    {
      label: '最后修改时间',
      width: '150px',
      showOverflowTooltip: true,
      render: (h, { row }) => {
        if (row.checkStatus) {
          return <ElmBadge status={row.checkStatus === 'APPROVED' ? 'success' : ''} text={row.checkStatusText} />;
        }
        return <span>-</span>;
      },
    },
    {
      label: '最后修改人',
      width: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => (
        <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'detail', row)}>
          详情
        </el-button>
      ),
    },
    {
      label: '操作',
      width: 120,
      fixed: 'right',
      render: (h, { row, $index }) => {
        return (
          <div>
            <ElmPopover message="确认删除该行？" buttonText="启用" uniqueId={$index} on-confirm={() => this.handleUse(row)} />
            <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'log', row)}>
              分配
            </el-button>
            <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'edit', row)}>
              修改
            </el-button>
            <ElmPopover message="确认删除该行？" uniqueId={$index + 1} on-confirm={() => this.handleUse(row)} />
          </div>
        );
      },
    },
  ],
};

export const COLUMNS_LOG = [
  {
    type: 'index',
    label: '序号',
    width: 80,
  },
  {
    label: '操作摘要',
    prop: 'operation',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '具体内容',
    prop: 'description',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '操作人',
    prop: 'operator',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '操作时间',
    prop: 'createTime',
    minWidth: 150,
    showOverflowTooltip: true,
  },
];

export const COLUMNS_DETAIL = [
  {
    label: '收费项',
    prop: 'productName',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '基本费',
    prop: 'amount',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '违约金',
    prop: 'penal',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '应收小计',
    prop: 'totalAmount',
    minWidth: 150,
    showOverflowTooltip: true,
  },
];
