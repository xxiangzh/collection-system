import { OR } from '@/enums/commonEnum';
import { multipliedByHundred } from '@/utils/util';

export const BUILDING_COLUMNS = [
  {
    type: 'selection',
    width: 50,
    reserveSelection: true,
  },
  {
    label: '序号',
    type: 'index',
    width: 50,
  },
  {
    label: '楼栋单元',
    showOverflowTooltip: true,
    render: (h, { row }) => (
      <span>
        {row.name}
        {row.unitName}
      </span>
    ),
  },
];

export const ROOT_COLUMNS = [
  {
    type: 'selection',
    width: 50,
    reserveSelection: true,
  },
  {
    label: '序号',
    type: 'index',
    width: 50,
  },
  {
    label: '楼栋单元',
    prop: 'buildingName',
    width: 100,
    showOverflowTooltip: true,
    render: (h, { row }) => (
      <span>
        {/* {row.buildingName} */}
        {row.buildingUnitName}
      </span>
    ),
  },
  {
    label: '房间号',
    prop: 'roomNo',
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    prop: 'customerName',
    showOverflowTooltip: true,
  },
];

export const PUBLICAREA_COLUMNS = [
  {
    type: 'selection',
    width: 50,
    reserveSelection: true,
  },
  {
    label: '序号',
    type: 'index',
    width: 50,
  },
  {
    label: '公区名称',
    prop: 'roomNo',
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    prop: 'customerName',
    showOverflowTooltip: true,
  },
];

export const CARPORT_COLUMNS = [
  {
    type: 'selection',
    width: 50,
    reserveSelection: true,
  },
  {
    label: '序号',
    type: 'index',
    width: 50,
  },
  {
    label: '车场',
    prop: 'parkName',
    width: 100,
    showOverflowTooltip: true,
    render: (h, { row, column }) => <span>{row[column.property] || row.buildingUnitName}</span>,
  },
  {
    label: '车位号',
    prop: 'no',
    showOverflowTooltip: true,
    render: (h, { row, column }) => <span>{row[column.property] || row.roomNo}</span>,
  },
  {
    label: '客户名称',
    prop: 'customerName',
    showOverflowTooltip: true,
  },
];

export const LINK_OBJECT_COLUMN = [
  {
    label: '收费类别',
    prop: 'categoryName',
    width: '100',
    showOverflowTooltip: true,
  },
  {
    label: '收费项',
    prop: 'name',
    showOverflowTooltip: true,
  },
  {
    label: '收费项编码',
    prop: 'code',
    showOverflowTooltip: true,
    width: '120',
    render: (h, { row, column }) => <span>{row[column.property] || '-'}</span>,
  },
  {
    label: '是否托收',
    prop: 'isCollection',
    showOverflowTooltip: true,
    width: '80',
    render: (h, { row }) => <span>{OR[row.isCollection]?.label ?? '-'}</span>,
  },
  {
    label: '违约金比例',
    prop: 'penaltyRatio',
    showOverflowTooltip: true,
    width: '100',
    render: (h, { row }) => <span>{multipliedByHundred(row.penaltyRatio)}%</span>,
  },
  {
    label: '计费方式',
    prop: 'feeRuleName',
    width: '120',
    showOverflowTooltip: true,
  },
  {
    label: '计费单价',
    prop: 'priceString',
    showOverflowTooltip: true,
  },
];

export const SUB_METER_COLUMN = [
  {
    label: '仪表',
    prop: 'subMeterList',
    showOverflowTooltip: true,
    width: '120',
    render: (h, { row }) => <span>{row.subMeterList?.map((item) => item.name).join(',') || '-'}</span>,
  },
  {
    label: '仪表号',
    prop: 'subMeterNoList',
    showOverflowTooltip: true,
    width: '120',
    render: (h, { row }) => <span>{row.subMeterList?.map((item) => item.no).join(',') || '-'}</span>,
  },
];

export const SUB_METER_NONE_COLUMN = [
  {
    label: '仪表',
    prop: 'subMeterList',
    showOverflowTooltip: true,
    width: '80',
    // eslint-disable-next-line no-unused-vars
    render: (h) => <span>-</span>,
  },
  {
    label: '仪表号',
    prop: 'subMeterNoList',
    showOverflowTooltip: true,
    width: '80',
    // eslint-disable-next-line no-unused-vars
    render: (h) => <span>-</span>,
  },
];
