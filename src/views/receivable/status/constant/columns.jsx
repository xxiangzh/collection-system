import ElmBadge from '@/components/Elm-badge/index.vue';
import { formatTime } from '@/utils/util';

let vm = null;
const sendThis = (_this) => {
  vm = _this;
};

export default {
  sendThis,
  COLUMNS: [
    {
      label: '物业项目',
      minWidth: '150px',
      fixed: 'left',
      prop: 'projectName',
      showOverflowTooltip: true,
    },
    {
      label: '应收月份',
      minWidth: '120px',
      fixed: 'left',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{ formatTime(row.receivableMonth, '{y}-{d}')}</span>,
    },
    {
      label: '生成结果',
      minWidth: '190px',
      showOverflowTooltip: true,
      render: (h, { row }) => <ElmBadge status={row.status ? 'success' : 'error'} text={row.status ? '生成成功' : '未生成'} />,
    },
    {
      label: '生成方式',
      minWidth: '180px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.type === 1 ? '自动生成' : row.type === 2 ? '手动生成' : '未生成' }</span>,
    },
    {
      label: '生成时间',
      minWidth: '180px',
      prop: 'updateTime',
      showOverflowTooltip: true,
    },
    {
      label: '操作人',
      minWidth: '120px',
      prop: 'createBy',
      showOverflowTooltip: true,
    },
  ],
};
