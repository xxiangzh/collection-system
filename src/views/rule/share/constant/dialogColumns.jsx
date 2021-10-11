export const COLUMNS_AREA = [
  //   {
  //     label: '是否空置',
  //     render: (h, { row }) => {
  //       return !row.newAdd ? (
  //         <span>{row.phone}</span>
  //       ) : (
  //         <el-select disabled placeholder="" value={''}>
  //           <el-option></el-option>
  //         </el-select>
  //       );
  //     },
  //     showOverflowTooltip: true,
  //   },
  {
    label: '建筑面积',
    // prop: 'typeText',
    render: (h, { row }) => {
      return !row.isSave ? (
        <span>{row.buildArea}</span>
      ) : (
        <el-input disabled placeholder="" value={row.buildArea ?? ''}></el-input>
      );
    },
    // width: 220,
    showOverflowTooltip: true,
  },
  {
    label: '建筑面积权重',
    render: (h, { row }) => {
      return !row.isSave ? (
        <span>{!row.total ? row.weightProportion : row.buildArea ? `${row.buildArea}/${row.total}` : ''}</span>
      ) : (
        <el-input disabled placeholder="" value={row.buildArea ? `${row.buildArea}/${row.total}` : ''}></el-input>
      );
    },
    // width: 170,
    showOverflowTooltip: true,
  },
];
export const COLUMNS_HOME = [
  {
    label: '权重比例',
    render: (h, { row }) => {
      return !row.isSave ? (
        <span>{!row.total ? row.weightProportion : `1/${row.total}` || ''}</span>
      ) : (
        <el-input disabled placeholder="" value={row.total ? `1/${row.total}` : ''}></el-input>
      );
    },
    showOverflowTooltip: true,
  },
];
export const COLUMNS_LIST_USAGE = [
  //   {
  //     label: '房间号',
  //     // prop: 'name',
  //     render: (h, { row }) => {
  //       return !row.newAdd ? (
  //         <span>{row.phone}</span>
  //       ) : (
  //         <el-select>
  //           <el-option></el-option>
  //         </el-select>
  //       );
  //     },
  //     // width: 170,
  //     showOverflowTooltip: true,
  //   },
  {
    label: '仪表号',
    render: (h, { row }) => {
      return !row.isSave ? <span>{row.meterNo}</span> : <el-input disabled value={row.meterNo || ''}></el-input>;
    },
    showOverflowTooltip: true,
    // width: 170,
    // render: (h, { row }) => <span>{formatTime(row.receivableDate, '{y}-{m}')}</span>,
  },
];
export const COLUMNS_WEIGHT = [
  // {
  //   label: '权重',
  //   render: (h, { row }) => {
  //     return !row.newAdd ? (
  //       <span>{row.weight}</span>
  //     ) : (
  //       <el-input
  //         value={row.weight}
  //         onkeyup="value=value.replace(/[^\d]/g,'')"
  //         onInput={(e) => {
  //           row.weight = e.replace(/[^0-9.]/g, '');
  //           this.calTotalArea();
  //         }}
  //         placeholder=""
  //       ></el-input>
  //     );
  //   },
  //   showOverflowTooltip: true,
  //   // width: 170,
  // },
  {
    label: '权重比例',
    render: (h, { row }) => {
      return !row.isSave ? (
        <span>{!row.total ? row.weightProportion : row.weight ? `${row.weight}/${row.total}` : ''}</span>
      ) : (
        <el-input disabled value={row.weight ? `${row.weight}/${row.total}` : ''} placeholder=""></el-input>
      );
    },
    showOverflowTooltip: true,
    // width: 170,
  },
];
