import ElmBadge from '@/components/Elm-badge/index.vue';
import ElmPopover from '@/components/Elm-popover/index.vue';

let vm = null;
const sendThis = (_this) => {
  vm = _this;
};

export default {
  sendThis,
  COLUMNS: [
    {
      label: '模板名称',
      minWidth: '180px',
      fixed: 'left',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.name ?? '-'}</span>,
    },
    {
      label: '模板类型',
      fixed: 'left',
      minWidth: '150px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.typeText ?? '-'}</span>,
    },
    {
      label: '创建人',
      minWidth: '120px',
      render: (h, { row }) => <span>{row.createBy ?? '-'}</span>,
      showOverflowTooltip: true,
    },
    {
      label: '启用状态',
      minWidth: '120px',
      showOverflowTooltip: true,
      render: (h, { row }) => {
        if (row.status) {
          return (
            <ElmBadge
              status={row.status === 'enabled' ? 'success' : row.status === 'disabled' ? 'error' : ''}
              text={row.statusText}
            />
          );
        }
        return <span>-</span>;
      },
    },
    {
      label: '创建时间',
      minWidth: '170px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.createTime ?? '-'}</span>,
    },
    {
      label: '启用时间',
      minWidth: '170px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.enableTime ?? '-'}</span>,
    },
    {
      label: '禁用时间',
      minWidth: '170px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.disableTime ?? '-'}</span>,
    },
    {
      label: '最后修改时间',
      minWidth: '170px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.updateTime ?? '-'}</span>,
    },
    {
      label: '最后修改人',
      minWidth: '130px',
      showOverflowTooltip: true,
      render: (h, { row }) => <span>{row.updateBy ?? '-'}</span>,
    },
    {
      label: '操作',
      minWidth: '220px',
      fixed: 'right',
      render: (h, { row, $index }) => {
        const BTN_ARR = {
          enable: (
            <ElmPopover
              buttonType="text"
              message={row.status === 'enabled' ? '确认禁用该模板？' : '确认启用该模板？'}
              buttonText={row.status === 'enabled' ? '禁用' : '启用'}
              uniqueId={$index}
              on-confirm={() => vm.handleEnable(row)}
            />
          ),
          allot: (
            <el-button
              type="text"
              size="medium"
              disabled={row.status !== 'enabled'}
              on-click={() => vm.$emit('action', 'allot', row)}
            >
              分配
            </el-button>
          ),
          preview: (
            <el-button type="text" size="medium" on-click={() => vm.$emit('action', 'preview', row)}>
              预览
            </el-button>
          ),
          update: (
            <el-button
              type="text"
              size="medium"
              disabled={row.status === 'enabled'}
              on-click={() => vm.$emit('action', 'edit', row)}
            >
              修改
            </el-button>
          ),
          delete: (
            <el-button
              type="delete"
              size="medium"
              disabled={row.status === 'enabled'}
              {...vm.directives.delete}
              on-click={() => vm.deleteData({ id: row.id, text: '确认删除该模板？' })}
            >
              删除
            </el-button>
          )
        };
        const SHOW_BTN_ARR = vm.getPermissionBtn(Object.keys(BTN_ARR).filter((i) => BTN_ARR[i]));
        return vm.TableHandleMore(h, BTN_ARR, SHOW_BTN_ARR, 4);
      },
    },
  ],
};
