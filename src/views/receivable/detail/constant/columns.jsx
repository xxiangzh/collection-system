import { customerStatusList } from '@/enums/commonEnum';
import { dataSourceTypeList } from './enums.js';

let obj = {};
export const sendObj = (name, val) => {
  obj[name] = val;
};

export const COLUMNS = [
  {
    label: '应收明细编码',
    prop: 'no',
  },
  {
    label: '物业项目',
    prop: 'projectName',
  },
  {
    label: '计费对象',
    sortable: 'custom',
    render: (h, { row }) => <span>{row.buildFloorRoom || '-'}</span>,
  },
  {
    label: '楼栋单元/车场',
    prop: 'buildingName',
    sortable: 'custom',
  },
  {
    label: '门牌号',
    prop: 'streetNo',
  },
  {
    label: '客户名称',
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
    render: (h, { row }) => <span>{row.ownerName || '-'}</span>,
  },
  {
    label: '业主状态',
    render: (h, { row }) => <span>{customerStatusList[row.ownerStatus]?.label || '-'}</span>,
  },
  {
    label: '计费面积/用量',
    prop: 'quantity',
    render: (h, { row }) => <span>{row.quantity ?? '-'}</span>,
  },
  {
    label: '计费单价',
    prop: 'price',
    render: (h, { row }) => {
      if (row.price.indexOf(',') > -1) {
        return h(
          'span',
          {},
          JSON.parse(row.price)
            .map((el) => el.price / 1)
            .join(',')
        );
      } else {
        return h('span', {}, row.price + '' || '-');
      }
    },
  },
  {
    label: '计费周期',
    render: (h, { row }) => <span>{row.generatePeriod || '-'}</span>,
  },
  {
    label: '计费月份',
    render: (h, { row }) => <span>{row.feeMonth || '-'}</span>,
  },
  {
    label: '计费开始日期',
    render: (h, { row }) => <span>{row.feeStartDate || '-'}</span>,
  },
  {
    label: '计费结束日期',
    render: (h, { row }) => <span>{row.feeEndDate || '-'}</span>,
  },
  {
    label: '应收月份',
    render: (h, { row }) => <span>{row.receivableMonth || '-'}</span>,
  },
  {
    label: '收费项',
    render: (h, { row }) => <span>{row.productName || '-'}</span>,
  },
  {
    label: '调整前应收金额',
    render: (h, { row }) => <span>{row.amount ?? '-'}</span>,
  },
  {
    label: '调整金额',
    // render: (h, { row }) => <span>{row.curAmount * 1 - row.amount * 1 ?? '-'}</span>,
    // render: (h, { row }) => <span>{obj.vm.Big(row.curAmount).minus(row.amount).toNumber().toFixed(2) ?? '-'}</span>,
    render: (h, { row }) => <span>{row.adjustAmount ?? '-'}</span>,
  },
  {
    label: '红冲金额',
    render: (h, { row }) => <span>{row.redHedgeAmount ?? '-'}</span>,
  },
  {
    label: '调整后应收金额',
    render: (h, { row }) => <span>{row.curAmount || '-'}</span>,
  },
  {
    label: '备注',
    render: (h, { row }) => <span>{row.description || '-'}</span>,
  },
  {
    label: '来源',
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
    render: (h, { row }) => <span>{row.createTime || ''}</span>,
  },
  {
    label: '操作人',
    render: (h, { row }) => <span>{row.createBy || '-'}</span>,
  },
  // {
  //   label: '应收来源',
  //   prop: 'sourceText',
  //   width: 120,
  //   showOverflowTooltip: true,
  // },
];
