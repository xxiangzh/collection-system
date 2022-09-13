// import { OR_NUM } from '@/enums/commonEnum';
let vm = null;
export const sendThis = (_this) => {
  vm = _this;
};
export const BTN_LIST = [
  {
    type: 'text',
    size: 'medium',
    directivesKey: 'UPDATE',
    actionKey: 'edit',
    name: '编辑',
  },
  {
    type: 'text',
    size: 'medium',
    directivesKey: 'LOG',
    actionKey: 'log',
    name: '日志',
  },
  {
    type: 'text',
    size: 'medium',
    directivesKey: 'DELETE',
    actionKey: 'delete',
    name: '删除',
  },
];
/* 生成按钮标签的方法 */
const generateRender = function (h, row, arr) {
  const group = [];
  if (arr.length <= 0) {
    return arr;
  }
  arr.forEach((item) => {
    group.push(
      h(
        'el-button',
        {
          attrs: { type: item.type, size: item.size },
          class: [item.className?.className || ''],
          directives: [{ name: 'permission', value: item.directivesKey }],
          on: {
            click: () => {
              vm.$emit('action', item.actionKey, row);
            },
          },
        },
        item.name
      )
    );
  });
  return group;
};
export const COLUMNS = [
  {
    type: 'selection',
    width: 50,
    reserveSelection: true,
  },
  {
    label: '物业项目',
    prop: 'projectName',
    // width: 170,
    showOverflowTooltip: true,
  },
  {
    label: '方案名称',
    prop: 'shareRuleName',
    // width: 170,
    showOverflowTooltip: true,
  },
  // {
  //   label: '方案编码',
  //   render: (h, { row }) => <span>{row.shareRuleCode ?? '-'}</span>,
  //   showOverflowTooltip: true,
  // },
  {
    label: '分摊方式',
    render: (h, { row }) => <span>{row.shareRuleTypeText ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '分摊类型',
    render: (h, { row }) => <span>{row.shareRuleWayText ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '分摊值计入',
    prop: 'productName',
    showOverflowTooltip: true,
    // width: 170,
  },
  {
    label: '状态',
    render: (h, { row }) => <span>{row.isEnable ? '启用' : '禁用'}</span>,
  },
  {
    label: '是否走表',
    render: (h, { row }) => <span>{row.isUseMeterText ?? '-'}</span>,
    showOverflowTooltip: true,
  },
  {
    label: '仪表列表',
    width: 120,
    render: (h, { row }) => {
      return (
        <div>
          <el-button
            type="text"
            disabled={`${row.isUseMeter}` === '0'}
            size="medium"
            {...vm.directives.meterDetail}
            on-click={() => vm.$emit('action', 'meter', row)}
          >
            查看详情
          </el-button>
        </div>
      );
    },
    showOverflowTooltip: true,
  },
  {
    label: '分摊对象',
    width: 150,
    render: (h, { row }) => {
      return (
        <div>
          <el-button type="text" size="medium" {...vm.directives.objectDetail} on-click={() => vm.$emit('action', 'object', row)}>
            查看详情
          </el-button>
        </div>
      );
    },
    showOverflowTooltip: true,
  },
  {
    label: '操作',
    width: 230,
    prop: 'name',
    fixed: 'right',
    render: (h, { row }) => {
      return h('div', generateRender(h, row, BTN_LIST));
    },
  },
];
