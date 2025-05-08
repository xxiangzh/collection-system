// import { OR } from '@/enums/commonEnum';
import ElmBadge from '@/components/Elm-badge/index.vue';

export const COLUMNS = [
  {
    type: 'selection',
    width: '40px',
    // reserveSelection: true,
    selectable: (row) => row.state === 0 || row.state === 3,
  },
  {
    label: '物业项目',
    prop: 'projectName',
    minWidth: 110,
    showOverflowTooltip: true,
  },
  {
    label: '仪表名称',
    minWidth: 120,
    prop: 'meterName',
    showOverflowTooltip: true,
  },
  {
    label: '仪表号',
    minWidth: 80,
    prop: 'meterNo',
    showOverflowTooltip: true,
  },
  {
    label: '状态',
    minWidth: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => (
      <ElmBadge status={{ 0: 'warning', 1: 'primary', 2: 'success', '-1': 'error' }[row.state]} text={row.stateText} />
    ),
  },
  {
    label: '上期读数',
    minWidth: 80,
    prop: 'lastTimeReading',
    showOverflowTooltip: true,
  },
  {
    label: '本期读数',
    minWidth: 80,
    prop: 'currentMonthReading',
    showOverflowTooltip: true,
  },
  {
    label: '本期用量',
    minWidth: 80,
    prop: 'usage',
    showOverflowTooltip: true,
  },
  {
    label: '抄表图片',
    width: 80,
    showOverflowTooltip: true,
    render: (h, { row }) =>
      row.readingOssUrl ? (
        <el-image
          style="width: 32px; height: 32px;display: block;"
          src={row.readingOssUrl}
          preview-src-list={[row.readingOssUrl]}
        ></el-image>
      ) : (
        '-'
      ),
  },
  {
    label: '应收月份',
    width: 80,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.receivableMonth || '-'}</span>,
  },
  {
    label: '计费月份',
    width: 80,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.feeMonth || '-'}</span>,
  },
  {
    label: '仪表倍率',
    minWidth: 80,
    prop: 'magnification',
    showOverflowTooltip: true,
  },
  // {
  //   label: '收费项',
  //   prop: 'productName',
  //   minWidth: 120,
  //   showOverflowTooltip: true,
  // },
  {
    label: '业务类型',
    minWidth: 120,
    prop: 'meterBuzTypeText',
    showOverflowTooltip: true,
  },
  {
    label: '仪表分类',
    prop: 'meterType',
    minWidth: 90,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.subMeterTypeText}</span>,
  },
  {
    label: '是否分表',
    minWidth: 80,
    render: (h, { row }) => <span>{row.subMeterFlagText}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '仪表位置',
    prop: 'location',
    minWidth: 110,
    showOverflowTooltip: true,
  },
  {
    label: '楼栋单元',
    minWidth: 130,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.buildingFloorName || '-'}</span>,
  },
  {
    label: '房间号',
    minWidth: 80,
    render: (h, { row }) => <span>{row.roomName ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    minWidth: 80,
    render: (h, { row }) => <span>{row.customerName ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '上级仪表号',
    minWidth: 100,
    render: (h, { row }) => <span>{row.parentMeterNo || '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '抄表时间',
    minWidth: 160,
    prop: 'readingTime',
    showOverflowTooltip: true,
  },
  {
    label: '更新时间',
    minWidth: 160,
    prop: 'updateTime',
    showOverflowTooltip: true,
  },
  {
    label: '抄表次数',
    minWidth: 80,
    prop: 'readCount',
    showOverflowTooltip: true,
  },
  {
    label: '抄表人',
    minWidth: 100,
    prop: 'readBy',
    showOverflowTooltip: true,
  },
];
