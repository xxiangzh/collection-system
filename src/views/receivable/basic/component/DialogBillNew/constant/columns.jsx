import Big from 'big.js';
import { Message } from 'element-ui';
import DblclickInput from '@/components/DblclickInput/index.vue';
import { formatTime } from '@/utils/util';

let vm = null;
const sendThis = (_this) => {
  vm = _this;
};
const TABLE_COLUMNS = [
  {
    title: '收费项',
    field: 'productName',
    showOverflowTooltip: true,
  },
  {
    title: '基本费-实收',
    field: 'balanceAmount',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return function () {
        return (
          <DblclickInput
            v-model={row.balanceAmount}
            fillValue={row.balanceAll}
            clearable={true}
            group="balanceAmount"
            inputLimit={{ limit: 2, type: '+', min: 0 }}
          ></DblclickInput>
        );
      }.call(vm);
    },
  },
  {
    title: '违约金-实收',
    field: 'penalAmount',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return function () {
        return (
          <DblclickInput
            v-model={row.penalAmount}
            fillValue={row.penalAll}
            clearable={true}
            group="penalAmount"
            inputLimit={{ limit: 2, type: '+', min: 0 }}
            onBlur={() => {
              if (row.penalAmount && Big(row.penalAmount).gt(row.penalAll)) {
                Message.warning('违约金实收不能大于欠收');
                row.penalAmount = row.penalAll;
              }
            }}
          ></DblclickInput>
        );
      }.call(vm);
    },
  },
  {
    title: '基本费-往月',
    field: 'recentPeriodBalance',
    width: 120,
    showOverflowTooltip: true,
  },
  {
    title: '基本费-上月',
    field: 'lastPeriodBalance',
    width: 120,
    showOverflowTooltip: true,
  },
  {
    title: '基本费-本月',
    field: 'thisPeriodBalance',
    width: 120,
    showOverflowTooltip: true,
  },
  {
    title: '违约金-往月',
    field: 'recentPeriodPenal',
    width: 120,
    showOverflowTooltip: true,
  },
  {
    title: '违约金-上月',
    field: 'lastPeriodPenal',
    width: 120,
    showOverflowTooltip: true,
  },
  {
    title: '违约金-本月',
    field: 'thisPeriodPenal',
    width: 120,
    showOverflowTooltip: true,
  },
  {
    title: '基本费-预收',
    field: 'advanceAmount',
    showOverflowTooltip: true,
  },
  // {
  //   title: '操作',
  //   field: 'operation',
  //   width: 80,
  //   showOverflowTooltip: true,
  //   render: (h, { row }) => {
  //     return (
  //       <div>
  //         <el-button type="text" size="medium" on-click={() => vm.handleClick('detail', row)}>
  //           明细
  //         </el-button>
  //       </div>
  //     );
  //   },
  // },
];

const DETAIL_COLUMNS = [
  {
    label: '收费项',
    prop: 'productName',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '应收月份',
    prop: 'receivableMonth',
    minWidth: 150,
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{formatTime(row.receivableMonth, '{y}-{m}')}</span>;
    },
  },
  {
    label: '基本费-应收',
    prop: 'receivableBalanceAmount',
    minWidth: 150,
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return (
        <span>
          {Big(row.totalBalanceAmount || 0)
            .plus(row.paidBalanceAmount || 0)
            .toNumber()}
        </span>
      );
    },
  },
  {
    label: '基本费-累计已收',
    prop: 'paidBalanceAmount',
    minWidth: 150,
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{row.paidBalanceAmount || 0}</span>;
    },
  },
  {
    label: '基本费-欠收',
    prop: 'totalBalanceAmount',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '基本费-实收',
    prop: 'balanceAmount',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return function () {
        return (
          <DblclickInput
            v-model={row.balanceAmount}
            fillValue={row.totalBalanceAmount}
            clearable={true}
            group="balanceAmount"
            inputLimit={{ limit: 2, type: '+', min: 0 }}
            onBlur={() => {
              if (row.balanceAmount && Big(row.balanceAmount).gt(row.totalBalanceAmount)) {
                Message.warning('基本费实收不能大于欠收');
                row.balanceAmount = row.totalBalanceAmount;
              }
            }}
          ></DblclickInput>
        );
      }.call(vm);
    },
  },
  {
    label: '违约金-应收',
    prop: 'receivablePenalAmount',
    minWidth: 150,
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return (
        <span>
          {Big(row.totalPenalAmount || 0)
            .plus(row.paidPenalAmount || 0)
            .toNumber()}
        </span>
      );
    },
  },
  {
    label: '违约金-累计已收',
    prop: 'paidPenalAmount',
    minWidth: 150,
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <span>{row.paidPenalAmount || 0}</span>;
    },
  },
  {
    label: '违约金-欠收',
    prop: 'totalPenalAmount',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '违约金-实收',
    prop: 'penalAmount',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return function () {
        return (
          <DblclickInput
            v-model={row.penalAmount}
            fillValue={row.totalPenalAmount}
            clearable={true}
            group="penalAmount"
            inputLimit={{ limit: 2, type: '+', min: 0 }}
            onBlur={() => {
              if (row.penalAmount && Big(row.penalAmount).gt(row.totalPenalAmount)) {
                Message.warning('违约金实收不能大于欠收');
                row.penalAmount = row.totalPenalAmount;
              }
            }}
          ></DblclickInput>
        );
      }.call(vm);
    },
  },
];

const LOG_COLUMNS = [
  {
    label: '用户',
    prop: 'operator',
    minWidth: 80,
    showOverflowTooltip: true,
  },
  {
    label: '摘要文本',
    prop: 'operation',
    minWidth: 640,
    showOverflowTooltip: true,
  },
  {
    label: '操作时间',
    prop: 'createTime',
    minWidth: 160,
    showOverflowTooltip: true,
  },
];

export default {
  sendThis,
  TABLE_COLUMNS,
  DETAIL_COLUMNS,
  LOG_COLUMNS,
};
