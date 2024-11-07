import ElmBadge from '@/components/Elm-badge/index.vue';
import router from '@/router';

export const COLUMNS = [
  {
    label: '项目ID',
    prop: 'projectId',
    fixed: 'left',
    showOverflowTooltip: true,
  },
  {
    label: '物业项目',
    prop: 'projectName',
    fixed: 'left',
    showOverflowTooltip: true,
  },
  {
    label: '业务类型',
    prop: 'businessTypeText',
    showOverflowTooltip: true,
  },
  {
    label: '活动标识',
    prop: 'tag',
    showOverflowTooltip: true,
    // eslint-disable-next-line no-unused-vars
    render: (h, { row }) => {
      return <span>年缴费</span>;
    },
  },
  {
    label: '计费对象',
    prop: 'chargeObjectName',
    showOverflowTooltip: true,
  },
  {
    label: '楼栋单元',
    prop: 'buildingName',
    showOverflowTooltip: true,
  },
  {
    label: '房间号',
    prop: 'roomName',
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    prop: 'customerName',
    showOverflowTooltip: true,
  },
  {
    label: '手机号',
    prop: 'mobile',
    showOverflowTooltip: true,
  },
  {
    label: '支付单号',
    prop: 'serialNo',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return (
        <span
          style="cursor: pointer"
          class="colorTheme"
          on-click={() =>
            router.push({
              path: `/charge/detail`,
              query: {
                serialNo: row.serialNo,
              },
            })
          }
        >
          {row.serialNo}
        </span>
      );
    },
  },
  {
    label: '支付总金额',
    prop: 'amount',
    showOverflowTooltip: true,
  },
  {
    label: '欠费支付金额',
    prop: 'billAmount',
    showOverflowTooltip: true,
  },
  {
    label: '不计算奖励预收金额',
    prop: 'advanceUnActAmount',
    showOverflowTooltip: true,
  },
  {
    label: '计算奖励预收金额',
    prop: 'advanceActAmount',
    showOverflowTooltip: true,
  },
  {
    label: '礼品经费',
    prop: 'actAmount',
    showOverflowTooltip: true,
  },
  {
    label: '领取状态',
    prop: 'isEnabled',
    showOverflowTooltip: true,
    render: (h, { row }) => {
      return <ElmBadge status={row.pickStateText === '已领取' ? 'success' : 'error'} text={row.pickStateText} />;
    },
  },
  {
    label: '支付时间',
    prop: 'payTime',
    showOverflowTooltip: true,
  },
  {
    label: '客户端',
    prop: 'chargeChannelText',
    showOverflowTooltip: true,
  },
  {
    label: '操作人',
    prop: 'updateBy',
    showOverflowTooltip: true,
  },
  {
    label: '操作时间',
    prop: 'updateTime',
    showOverflowTooltip: true,
  },
];
