import { formatTime } from '@/utils/util.js';
import ElmBadge from '@/components/Elm-badge/index.vue';
import { customerStatusList } from '@/enums/commonEnum';

let vm = null;
const sendThis = (_this) => {
  vm = _this;
};

export default {
  sendThis,
  COLUMNS: [
    {
      label: '物业项目',
      prop: 'projectName',
      minWidth: 130,
      fixed: 'left',
      showOverflowTooltip: true,
    },
    // {
    //   label: '收费详情',
    //   minWidth: 130,
    //   render: (h, { row }) => {
    //     return (
    //       <div>
    //         <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'detail', row)}>
    //           查看详情
    //         </el-button>
    //       </div>
    //     );
    //   },
    // },
    {
      label: '计费对象',
      fixed: 'left',
      minWidth: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.chargeObjectName || '-'}</span>,
    },
    {
      label: '公区',
      fixed: 'left',
      minWidth: 90,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.publicAreaName || '-'}</span>,
    },
    {
      label: '客户名称',
      fixed: 'left',
      minWidth: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.customerName || '-'}</span>,
    },
    // {
    //   label: '客户状态',
    //   width: 120,
    //   showOverflowTooltip: true,
    //   render: (h, { row }) => <span>{customerStatusList[row.customerStatus]?.label || '-'}</span>,
    // },
    {
      label: '业主名称',
      prop: 'ownerName',
      width: 120,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.ownerName || '-'}</span>,
    },
    {
      label: '业主状态',
      width: 120,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{customerStatusList[row.ownerStatus]?.label || '-'}</span>,
    },
    {
      label: '手机号',
      minWidth: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.customerMobile || '-'}</span>,
    },
    {
      label: '实收金额',
      minWidth: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.collectAmount || '-'}</span>,
    },
    {
      label: '已退金额',
      minWidth: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.amount || '-'}</span>,
    },
    {
      label: '退款类型',
      minWidth: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.refundTypeText || '-'}</span>,
    },
    {
      label: '收款人',
      minWidth: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.payeeUser || '-'}</span>,
    },
    {
      label: '确认状态',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => {
        switch (row.confirmStatus) {
          case 'NOCONFIRM':
            row.collectionStatusText = '';
            break;
          case 'CONFIRMED':
            row.collectionStatusText = 'success';
            break;
          case 'CANCELED':
            row.collectionStatusText = 'error';
            break;
          default:
            break;
        }
        return <ElmBadge status={row.collectionStatusText} text={row.confirmStatusText} />;
      },
    },
    {
      label: '收款时间',
      minWidth: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.chargeTime || '-'}</span>,
    },
    // {
    //   label: '月结月份',
    //   minWidth: 130,
    //   showOverflowTooltip: true,
    //   render: (h, { row }) => <span>{formatTime(row.closeMonth, '{y}-{m}')}</span>,
    // },
    {
      label: '备注',
      minWidth: 130,
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.remark || '-'}</span>,
    },
    {
      label: '操作',
      minWidth: 200,
      fixed: 'right',
      render: (h, { row }) => {
        const BTN_ARR = {
          detail: (
            <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'detail', row)}>
              详情
            </el-button>
          ),
          withdraw: (
            <el-button
              type="text"
              size="medium"
              disabled={row.checkStatus !== 'NOCONFIRM'}
              on-click={() => vm.$emit('action', 'withdraw', row)}
            >
              撤回
            </el-button>
          ),
          invoicing: (
            <el-button
              type="text"
              size="medium"
              on-click={() => vm.$emit('action', 'invoicing', row)}
            >
              查看收据
            </el-button>
          ),
          log: (
            <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'log', row)}>
              日志
            </el-button>
          )
        };
        const SHOW_BTN_ARR = vm.getPermissionBtn(Object.keys(BTN_ARR).filter(i => BTN_ARR[i]));
        return vm.TableHandleMore(h, BTN_ARR, SHOW_BTN_ARR);
      },
    },
  ],
};
export const COLUMNS_DETAIL = [
  {
    label: '序号',
    type: 'index',
    width: 80,
  },
  {
    label: '计价方案',
    prop: 'ruleName',
    showOverflowTooltip: true,
  },
  {
    label: '收费类别',
    prop: 'categoryName',
    showOverflowTooltip: true,
  },
  {
    label: '收费项',
    prop: 'productName',
    showOverflowTooltip: true,
  },
  {
    label: '计价方式',
    prop: 'valuationTypeText',
    showOverflowTooltip: true,
  },
  {
    label: '单价',
    prop: 'price',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return row.valuationType === 'LADDER' ? (
        <span>
          {JSON.parse(row.ladderPrice || '[]')
            .map((item) => item.price)
            .join(',')}
        </span>
      ) : (
        <span>{row.price}</span>
      );
    },
  },
  {
    label: '最低收费',
    prop: 'minAmount',
    showOverflowTooltip: true,
  },
  {
    label: '数量',
    prop: 'quantity',
    showOverflowTooltip: true,
  },
  {
    label: '参考金额',
    prop: 'calAmount',
    showOverflowTooltip: true,
  },
  {
    label: '实收金额',
    prop: 'amount',
    showOverflowTooltip: true,
  },
  {
    label: '备注',
    prop: 'description',
    showOverflowTooltip: true,
  },
];
