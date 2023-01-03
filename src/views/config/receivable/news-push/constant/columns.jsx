import ElmBadge from '@/components/Elm-badge/index.vue';

let vm = null;
const sendThis = (_this) => {
  vm = _this;
};

export default {
  sendThis,
  COLUMNS: [
    {
      label: '推送类型',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.typeText ?? '-'}</span>,
    },
    {
      label: '推送方式',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.pushModeText ?? '-'}</span>,
    },
    {
      label: '推送时效',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.prescriptionText ?? '-'}</span>,
    },
    {
      label: '启用状态',
      showOverflowTooltip: true,
      render: (h, { row }) => {
        if (row.status || `${row.status}` === '0') {
          return <ElmBadge status={`${row.status}` === '1' ? 'success' : 'error'} text={row.statusText} />;
        }
        return <span>-</span>;
      },
    },
    {
      label: '操作',
      render: (h, { row }) => {
        const BTN_ARR = {
          enable: (
            <el-button type="text" size="medium" on-click={() => vm.handleEnable(row)}>
              {`${row.status}` === '1' ? '禁用' : '启用'}
            </el-button>
          ),
          update: (
            <el-button
              type="text"
              size="medium"
              disabled={`${row.status}` === '1'}
              on-click={() => vm.$emit('action', 'edit', row)}
            >
              修改
            </el-button>
          ),
          delete: (
            <el-button
              type="text"
              size="medium"
              disabled={`${row.status}` === '1'}
              on-click={() => vm.deleteData({ id: row?.id })}
            >
              删除
            </el-button>
          )
        }
        const SHOW_BTN_ARR = vm.getPermissionBtn(Object.keys(BTN_ARR).filter((i) => BTN_ARR[i]));
        return vm.TableHandleMore(h, BTN_ARR, SHOW_BTN_ARR);
      },
    },
  ],
};

export const COLUMNS_LOG = [
  // {
  //   type: 'index',
  //   label: '序号',
  //   width: 80,
  // },
  {
    label: '操作时间',
    prop: 'operation',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '状态',
    prop: 'description',
    minWidth: 150,
    showOverflowTooltip: true,
  },
  {
    label: '处理人',
    prop: 'description',
    minWidth: 150,
    showOverflowTooltip: true,
  },
];
