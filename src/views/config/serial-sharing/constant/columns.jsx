import ElmBadge from '@/components/Elm-badge/index.vue';
import { OR } from '@/enums/commonEnum';

export const COLUMNS = [
  {
    type: 'index',
    label: '序号',
    width: 50,
  },
  {
    label: '收费类型',
    prop: 'chargeBusinessTypeText',
    minWidth: '100px',
    showOverflowTooltip: true,
  },
  {
    label: '物业项目',
    prop: 'projectName',
    minWidth: '110px',
    showOverflowTooltip: true,
  },
  {
    label: '分账规则编号',
    prop: 'sharingRuleNo',
    minWidth: '110px',
    showOverflowTooltip: true,
  },
  {
    label: '分账方式',
    prop: 'sharingWayText',
    minWidth: '110px',
    showOverflowTooltip: true,
  },
  {
    label: '状态',
    minWidth: '110px',
    render: (h, { row }) => <ElmBadge status={row.isEnabled ? 'success' : 'error'} text={row.isEnabledText} />,
    showOverflowTooltip: true,
  },
  {
    label: '创建人',
    prop: 'createBy',
    minWidth: '110px',
    showOverflowTooltip: true,
  },
  {
    label: '创建时间',
    minWidth: '110px',
    prop: 'createTime',
    showOverflowTooltip: true,
  },
  {
    label: '更新时间',
    minWidth: '110px',
    prop: 'updateTime',
    showOverflowTooltip: true,
  },
];

export const COLUMNS_BAIL = [
  {
    type: 'index',
    label: '序号',
    width: 50,
  },
  {
    label: '物业项目',
    prop: 'projectName',
    minWidth: 100,
    showOverflowTooltip: true,
  },
  {
    label: '保底金额类型',
    prop: 'bailAmountTypeText',
    minWidth: 110,
    showOverflowTooltip: true,
  },
  {
    label: '周期类型',
    prop: 'bailCycleTypeText',
    minWidth: 80,
    showOverflowTooltip: true,
  },
  {
    label: '周期',
    prop: 'sharingPeriod',
    minWidth: 80,
    showOverflowTooltip: true,
  },
  {
    label: '本期保底金额',
    prop: 'bailAmount',
    minWidth: 110,
    showOverflowTooltip: true,
  },
  {
    label: '往期是否缴清',
    prop: 'preIsClear',
    minWidth: 110,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{OR[row.preIsClear]?.label ?? '-'}</span>,
  },
  {
    label: '往期未缴总额',
    prop: 'preUnclearAmount',
    minWidth: 110,
    showOverflowTooltip: true,
  },
  {
    label: '欠款划扣',
    prop: 'unclearSharingAmount',
    minWidth: 80,
    showOverflowTooltip: true,
  },
  {
    label: '划扣退款',
    prop: 'unclearSharingRefundAmount',
    minWidth: 80,
    showOverflowTooltip: true,
  },
  {
    label: '分账退款',
    prop: 'preSharingRefundAmount',
    minWidth: 80,
    showOverflowTooltip: true,
  },
  {
    label: '剩余未缴',
    prop: 'surplusUnclearAmount',
    minWidth: 80,
    showOverflowTooltip: true,
  },
  {
    label: '本期分账总额',
    prop: 'currentSharingAmount',
    minWidth: 110,
    showOverflowTooltip: true,
  },
  {
    label: '创建时间',
    prop: 'createTime',
    minWidth: 160,
    showOverflowTooltip: true,
  },
  {
    label: '更新时间',
    prop: 'updateTime',
    minWidth: 160,
    showOverflowTooltip: true,
  },
];

export const COLUMNS_BAIL_DETAIL = [
  {
    label: '记录流水号',
    prop: 'id',
    minWidth: 180,
    showOverflowTooltip: true,
  },
  {
    label: '业务单号',
    prop: 'changeNo',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    label: '所属周期',
    prop: 'sharingPeriod',
    minWidth: 90,
    showOverflowTooltip: true,
  },
  {
    label: '变动类型',
    prop: 'changeTypeText',
    minWidth: 90,
    showOverflowTooltip: true,
  },
  {
    label: '变动金额',
    prop: 'changeAmount',
    minWidth: 90,
    showOverflowTooltip: true,
  },
  {
    label: '剩余未缴',
    prop: 'surplusUnclearAmount',
    minWidth: 90,
    showOverflowTooltip: true,
  },
  {
    label: '业务发生时间',
    prop: 'changeTime',
    minWidth: 170,
    showOverflowTooltip: true,
  },
  {
    label: '创建时间',
    prop: 'createTime',
    minWidth: 170,
    showOverflowTooltip: true,
  },
];
