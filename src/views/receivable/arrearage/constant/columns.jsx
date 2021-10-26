export const COLUMNS = [
  {
    type: 'selection',
    width: 50,
    reserveSelection: true,
  },
  {
    label: '物业收费项目',
    prop: 'projectName',
    showOverflowTooltip: true,
  },
  {
    label: '楼栋单元房间号',
    prop: 'buildingName',
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    prop: 'userName',
    showOverflowTooltip: true,
  },
  {
    label: '往月欠款',
    prop: 'priorPeriodArrears',
    showOverflowTooltip: true,
  },
  {
    label: '往月预收',
    prop: 'preReceivables',
    showOverflowTooltip: true,
  },
  {
    label: '本月金额',
    prop: 'curAmount',
    showOverflowTooltip: true,
  },
  {
    label: '本月应缴',
    prop: 'curPayableAmount',
    showOverflowTooltip: true,
  },
  {
    label: '违约金',
    prop: 'penalty',
    showOverflowTooltip: true,
  },
  {
    label: '应缴合计',
    prop: 'totalPayAmount',
    showOverflowTooltip: true,
  },
];

