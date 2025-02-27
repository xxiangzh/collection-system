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
      render: (h, { row }) => <span>{formatTime(row.receivableMonth, '{y}-{m}')}</span>,
    },
    {
      label: '生成结果',
      minWidth: '190px',
      showOverflowTooltip: true,
      render: (h, { row }) => (
        <ElmBadge status={row.status === -1 ? 'error' : row.status ? 'success' : 'warning'} text={row.statusText} />
      ),
    },
    {
      label: '生成方式',
      render: (h, { row }) => <span>{row.typeText}</span>,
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
