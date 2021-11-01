export const COLUMNS = [
  {
    type: 'selection',
    width: 50,
    reserveSelection: true,
  },
  {
    label: '物业收费项目',
    prop: 'projectName',
    width: 180,
    showOverflowTooltip: true,
  },
  {
    label: '楼栋单元房间号',
    prop: 'buildFloorRoom',
    width: 180,
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    prop: 'customerName',
    showOverflowTooltip: true,
  },
  {
    label: '往月欠款',
    prop: 'priorMonthArrears',
    showOverflowTooltip: true,
  },
  {
    label: '往月预收',
    prop: 'priorMonthPreReceivables',
    showOverflowTooltip: true,
  },
  {
    label: '本月金额',
    prop: 'curMonthAmount',
    showOverflowTooltip: true,
  },
  {
    label: '本月应缴',
    prop: 'curMonthArrears',
    showOverflowTooltip: true,
  },
  {
    label: '违约金',
    prop: 'penalty',
    showOverflowTooltip: true,
  },
  {
    label: '应缴合计',
    prop: 'totalAmount',
    showOverflowTooltip: true,
  },
];

