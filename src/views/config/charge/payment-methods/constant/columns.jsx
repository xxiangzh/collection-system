export default {
  COLUMNS: [
    {
      title: '收单机构',
      field: 'chargeOrgName',
    },
    {
      title: '系统收款方式',
      field: 'payWayText',
    },
    {
      title: '收款方式编码',
      field: 'code',
    },
    {
      title: '收款方式名称',
      field: 'name',
    },
    {
      title: '适用范围',
      field: 'applyProjects',
      formatter: ({ cellValue }) => {
        return cellValue[0].projectName;
      },
    },
  ],
};
