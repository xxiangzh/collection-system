
import { customerStatusList } from '@/enums/commonEnum';
import { dataSourceTypeList } from './enums.js';

let obj = {};
export const sendObj = (name, val) => {
  obj[name] = val
};

export const COLUMNS = [
  {
    label: '应收明细编码',
    prop: 'no',
    width: 150,
    showOverflowTooltip: true,
  },
  {
    label: '物业项目',
    prop: 'projectName',
    width: 180,
    showOverflowTooltip: true,
  },
  {
    label: '计费对象',
    width: 180,
    // prop: 'buildFloorRoom',
    sortable: 'custom',
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.buildFloorRoom || '-'}</span>,
  },
  {
    label: '楼栋单元/车场',
    prop: 'buildingName',
    sortable: 'custom',
    showOverflowTooltip: true,
    width: 140,
  },
  {
    label: '客户名称',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.customerName || '-'}</span>,
  },
  // {
  //   label: '客户状态',
  //   width: 120,
  //   showOverflowTooltip: true,
  //   render: (h, { row }) => <span>{customerStatusList[row.customerStatus]?.label || '-'}</span>,
  // },
  {
    label: '业主名称',
    // prop: 'ownerName',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.ownerName || '-'}</span>,
  },
  {
    label: '业主状态',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{customerStatusList[row.ownerStatus]?.label || '-'}</span>,
  },
  {
    label: '计费面积/用量',
    prop: 'quantity',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.quantity ?? '-'}</span>,
  },
  {
    label: '计费单价',
    prop: 'price',
    width: 150,
    showOverflowTooltip: true,
    render: (h, { row }) => {
      if (row.price.indexOf(',') > -1) {
        return h(
          'span',
          {},
          JSON.parse(row.price)
            .map((el) => (el.price / 1))
            .join(',')
        );
      } else {
        return h('span', {}, row.price+'' || '-');
      }
    },
  },
  {
    label: '计费周期',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.generatePeriod || '-'}</span>,
  },
  {
    label: '计费月份',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.feeMonth || '-'}</span>,
  },
  {
    label: '计费开始日期',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.feeStartDate || '-'}</span>,
  },
  {
    label: '计费结束日期',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.feeEndDate || '-'}</span>,
  },
  {
    label: '应收月份',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.receivableMonth || '-'}</span>,
  },
  {
    label: '收费项',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.productName || '-'}</span>,
  },
  {
    label: '调整前应收金额',
    minWidth: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.amount ?? '-'}</span>,
  },
  {
    label: '调整金额',
    minWidth: 110,
    showOverflowTooltip: true,
    // render: (h, { row }) => <span>{row.curAmount * 1 - row.amount * 1 ?? '-'}</span>,
    // render: (h, { row }) => <span>{obj.vm.Big(row.curAmount).minus(row.amount).toNumber().toFixed(2) ?? '-'}</span>,
    render: (h, { row }) => <span>{row.adjustAmount ?? '-'}</span>,
  },
  {
    label: '红冲金额',
    minWidth: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.redHedgeAmount ?? '-'}</span>,
  },
  {
    label: '调整后应收金额',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.curAmount || '-'}</span>,
  },
  {
    label: '备注',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.description || '-'}</span>,
  },
  {
    label: '来源',
    width: 100,
    showOverflowTooltip: true,
    render: (h, { row }) => {
      function getTime(date) {
        return new Date(`${date}-01 00:00:00`).getTime();
      }
      const { createTime, receivableMonth } = row;
      if (createTime == null && getTime(receivableMonth) <= getTime('2024-04')) {
        return <span>属于“数据来源”功能上线前数据</span>;
      }
      return <span>{dataSourceTypeList[row.dataSource ?? 0]?.label || ''}</span>;
    },
  },
  {
    label: '导入时间',
    width: 120,
    showOverflowTooltip: true,
    render: (h, { row }) => <span>{row.createTime || ''}</span>,
  },
  // {
  //   label: '应收来源',
  //   prop: 'sourceText',
  //   width: 120,
  //   showOverflowTooltip: true,
  // },
];
