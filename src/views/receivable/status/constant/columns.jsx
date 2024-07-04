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
      fixed: 'left',
      prop: 'projectName',
    },
    {
      label: '应收月份',
      fixed: 'left',
      render: (h, { row }) => <span>{ formatTime(row.receivableMonth, '{y}-{m}')}</span>,
    },
    {
      label: '生成结果',
      minWidth: '190px',
      showOverflowTooltip: true,
      render: (h, { row }) => <ElmBadge status={row.status ? 'success' : 'error'} text={row.status ? '生成成功' : '未生成'} />,
    },
    {
      label: '生成方式',
      render: (h, { row }) => <span>{row.type === 1 ? '自动生成' : row.type === 2 ? '手动生成' : '未生成' }</span>,
    },
    {
      label: '生成时间',
      prop: 'updateTime',
    },
    {
      label: '操作人',
      prop: 'createBy',
    },
  ],
};
