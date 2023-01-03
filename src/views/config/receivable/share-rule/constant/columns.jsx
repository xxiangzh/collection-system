// import { OR_NUM } from '@/enums/commonEnum';
let vm = null;
export const sendThis = (_this) => {
  vm = _this;
};
export const BTN_LIST = [
  {
    type: 'text',
    size: 'medium',
    directivesKey: 'update',
    actionKey: 'edit',
    name: '编辑',
  },
  {
    type: 'text',
    size: 'medium',
    directivesKey: 'log',
    actionKey: 'log',
    name: '日志',
  },
];
/* 生成按钮标签的方法 */
const generateRender = function (h, row, arr) {
  const BTN_ARR = {};
  arr.forEach((item) => {
    BTN_ARR[item.directivesKey] = 
      h(
        'el-button',
        {
          attrs: { type: item.type, size: item.size },
          class: [item?.className || ''],
          on: {
            click: () => {
              vm.$emit('action', item.actionKey, row);
            },
          },
        },
        item.name
      )
    ;
  });
  const SHOW_BTN_ARR = vm.getPermissionBtn(arr.map(i => i.directivesKey))
  return vm.TableHandleMore(h, BTN_ARR, SHOW_BTN_ARR);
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
    width: 100,
    prop: 'name',
    fixed: 'right',
    render: (h, { row }) => generateRender(h, row, BTN_LIST),
  },
];
