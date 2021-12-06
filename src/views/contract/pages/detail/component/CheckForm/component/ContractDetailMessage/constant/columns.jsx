export const PUBLIC_COLUMNS = [
  {
    label: '公共区域',
    prop: 'name',
  },
  {
    label: '具体位置',
    render: (h, { row }) => <div>{ row.locationType === 'OUTBUILDING' ? row.location : row.floorNo ? `${row.buildingName}${row.floorNo}` : row.buildingName }</div>
  },
]
export const BUSINESS_COLUMNS = [
  {
    label: '楼层',
    prop: 'floorNo',
  },
  {
    label: '规划房号',
    prop: 'planHouseNo',
  },
  {
    label: '经营房号',
    prop: 'no',
  },
]
export const PLAN_COLUMNS = [
  {
    label: '楼层',
    prop: 'floorNo',
  },
  {
    label: '规划房号',
    prop: 'roomNo',
  },
]