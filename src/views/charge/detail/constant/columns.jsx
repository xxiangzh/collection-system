import ElmBadge from '@/components/Elm-badge/index.vue';

let vm = null;
const sendThis = (_this) => {
  vm = _this;
};

export default {
  sendThis,
  COLUMNS: [
    {
      type: 'selection',
      width: '50px',
    },
    {
      label: '物业项目',
      prop: 'projectName',
      fixed: 'left',
      showOverflowTooltip: true,
    },
    {
      label: '业务单据号',
      render: (h, { row }) => <span>{row.no ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '收款类型',
      prop: 'businessTypeText',
      render: (h, { row }) => <span>{row.businessTypeText ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '收费对象',
      prop: 'chargeObjectName',
      render: (h, { row }) => <span>{row.chargeObjectName ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '客户名称',
      prop: 'customerName',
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
                <i
                  class="el-icon-tickets pointer"
                  slot="reference"
                  onClick={() => {
                    vm.$emit('action', 'detail', row);
                  }}
                ></i>
              </el-popover>
            </div>
          );
        } else {
          return <div>-</div>;
        }
      },
    },
    {
      label: '实收金额',
      render: (h, { row }) => <span>{row.amount ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '收款人员',
      render: (h, { row }) => <span>{row.chargeEmployeeName ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '审核状态',
      showOverflowTooltip: true,
      render: (h, { row }) => <ElmBadge status={row.checkStatus === 'CHECKED' ? 'success' : ''} text={row.checkStatusText} />,
    },
    {
      label: '收费项',
      showOverflowTooltip: true,
      render: (h, { row }) => <ElmBadge status={row.checkStatus === 'CHECKED' ? 'success' : ''} text={row.checkStatusText} />,
    },
    {
      label: '收款时间',
      render: (h, { row }) => <span>{row.chargeTime ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '月结月份',
      render: (h, { row }) => <span>{row.closeMonth ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '开票状态',
      render: (h, { row }) => <span>{row.invoiceStatusText ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '备注',
      render: (h, { row }) => <span>{row.remark ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '操作',
      width: 120,
      fixed: 'right',
      render: (h, { row }) => {
        return (
          <div>
            <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'examine', row)}>
              审核
            </el-button>
            <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'logs', row)}>
              日志
            </el-button>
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
