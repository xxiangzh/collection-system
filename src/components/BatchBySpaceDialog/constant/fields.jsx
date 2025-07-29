const BUILDING_COLUMNS = [
  {
    type: 'selection',
    width: 50,
    reserveSelection: true,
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

const SPACE_COLUMNS = [
  {
    type: 'selection',
    width: 50,
    reserveSelection: true,
  },
  {
    label: '楼栋单元',
    prop: 'buildingUnitName',
    showOverflowTooltip: true,
  },
  {
    label: '房间号',
    prop: 'roomNo',
    showOverflowTooltip: true,
  },
];

const PARKLOT_COLUMNS = [
  {
    type: 'selection',
    width: 50,
    reserveSelection: true,
  },
  {
    label: '车场',
    prop: 'parkName',
    showOverflowTooltip: true,
  },
  {
    label: '车位号',
    prop: 'no',
    showOverflowTooltip: true,
  },
]

const PUBLICAREA_COLUMNS = [
  {
    type: 'selection',
    width: 50,
    reserveSelection: true,
  },
  {
    label: '公区名称',
    prop: 'roomNo',
    showOverflowTooltip: true,
  },
]

const RECOIL_SPACE_COLUMNS = [
  ...SPACE_COLUMNS,
  {
    label: '客户名称',
    prop: 'customerName',
    showOverflowTooltip: true,
  },
]

const RECOIL_PARKLOT_COLUMNS = [
  {
    type: 'selection',
    width: 50,
    reserveSelection: true,
  },
  {
    label: '车场',
    prop: 'buildingUnitName',
    showOverflowTooltip: true,
  },
  {
    label: '车位号',
    prop: 'roomNo',
    showOverflowTooltip: true,
  },
  {
    label: '客户名称',
    prop: 'customerName',
    showOverflowTooltip: true,
  },
]

export const COLUMNS = {
  building: BUILDING_COLUMNS,
  space: SPACE_COLUMNS,
  parkLot: PARKLOT_COLUMNS,
  recoilSpace: RECOIL_SPACE_COLUMNS,
  recoilParkLot: RECOIL_PARKLOT_COLUMNS,
  publicArea: PUBLICAREA_COLUMNS,
}

const COMMON_FIELD = [
  {
    label: '请选择客户群',
    value: 'customerType',
    type: 'select',
    list: 'customerTypeList',
    event: 'customerType',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      style: 'width: 200px',
      filterable: true,
    },
  }
]

const SPACE_FIELD = [
  {
    label: '楼栋单元',
    value: 'buildingId',
    type: 'select',
    list: 'buildingsList',
    defaultProps: {
      label: 'label',
      value: 'value',
    },
    el: {
      clearable: true,
      style: 'width: 200px',
      filterable: true,
    },
  },
  {
    label: '房间号',
    value: 'roomNo',
    type: 'slot',
  },
]

export const FIELD_LIST = {
  building: COMMON_FIELD,
  space: [...COMMON_FIELD, ...SPACE_FIELD],
  parkLot: COMMON_FIELD,
  publicArea: COMMON_FIELD,
}

export const CUSTOMER_TYPE_LIST = {
  building: {
    label: '楼栋单元',
    value: 'building',
  },
  space: {
    label: '房间',
    value: 'space',
  },
  parkLot: {
    label: '车位',
    value: 'parkLot',
  }
}

export const CUSTOMER_TYPE_LIST_WITH_PUBLICAREA = {
  ...CUSTOMER_TYPE_LIST,
  publicArea: {
    label: '公区',
    value: 'publicArea',
  }
}

