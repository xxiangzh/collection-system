let vm = null;
const sendThis = (_this) => {
  vm = _this;
};
console.log(vm, 'vm');
export default {
  sendThis,
  COLUMNS: [
    {
      label: '楼栋单元',
      prop: 'buildUnitName',
      showOverflowTooltip: true,
    },
    {
      label: '楼层',
      prop: 'floorNo',
      showOverflowTooltip: true,
    },
    {
      label: '房间号',
      prop: 'roomNo',
      showOverflowTooltip: true,
    },
    {
      label: '分摊系数',
      prop: 'shareRatioBase',
      showOverflowTooltip: true,
    },
    {
      label: '自动系数',
      prop: 'autoRate',
      showOverflowTooltip: true,
    },
    {
      label: '手动系数',
      prop: 'handRate',
      minWidth: 100,
      render: (h, { row }) => {
        return row.isEdit ? (
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <el-input-number
              value={row.handRate}
              onInput={(value) => {
                vm.handNewRate = value;
              }}
              controls={false}
              max={1}
              min={0}
              style={{
                display: 'flex',
                flex: '0.9',
              }}
            ></el-input-number>
            <i
              class="el-icon-check pointer"
              onClick={() => {
                row.isEdit = false;
                vm.handleRate(row);
              }}
            ></i>
            <i
              class="el-icon-close pointer"
              onClick={() => {
                row.isEdit = false;
              }}
            ></i>
          </div>
        ) : (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                display: 'flex',
                flex: '0.6',
              }}
            >
              {row.handRate}
            </span>
            <i
              class="el-icon-edit-outline pointer"
              onClick={() => {
                row.isEdit = true;
              }}
            ></i>
          </div>
        );
      },
      showOverflowTooltip: true,
    },
    {
      label: '复合系数',
      prop: 'compositeRate',
      // width: 220,
      showOverflowTooltip: true,
    },
    {
      label: '分摊比例',
      prop: 'shareRatio',
      // width: 220,
      showOverflowTooltip: true,
    },
  ],
};

// // 按面积分摊
// export const COLUMNS_AREA = Object.freeze([
//   {
//     label: '楼栋单元',
//     prop: 'buildUnitName',
//     // width: 220,
//     showOverflowTooltip: true,
//   },
//   {
//     label: '楼层',
//     prop: 'floorNo',
//     // width: 220,
//     showOverflowTooltip: true,
//   },
//   {
//     label: '房间号',
//     prop: 'roomNo',
//     // width: 220,
//     showOverflowTooltip: true,
//   },
//   {
//     label: '建筑面积',
//     prop: 'buildArea',
//     // width: 220,
//     showOverflowTooltip: true,
//   },
//   {
//     label: '分摊系数',
//     prop: 'buildArea',
//     // width: 220,
//     showOverflowTooltip: true,
//   },
//   {
//     label: '自动系数',
//     prop: 'buildArea',
//     // width: 220,
//     showOverflowTooltip: true,
//   },
//   {
//     label: '手动系数',
//     prop: 'buildArea',
//     // width: 220,
//     showOverflowTooltip: true,
//   },
//   {
//     label: '复合系数',
//     prop: 'buildArea',
//     // width: 220,
//     showOverflowTooltip: true,
//   },
//   {
//     label: '分摊比例',
//     prop: 'buildArea',
//     // width: 220,
//     showOverflowTooltip: true,
//   },
// ]);
// // 按户数和按系数分摊
// export const COLUMNS_HOME = Object.freeze([
//   {
//     label: '楼栋单元',
//     prop: 'buildUnitName',
//     // width: 220,
//     showOverflowTooltip: true,
//   },
//   {
//     label: '楼层',
//     prop: 'floorNo',
//     // width: 220,
//     showOverflowTooltip: true,
//   },
//   {
//     label: '房间号',
//     prop: 'roomNo',
//     // width: 220,
//     showOverflowTooltip: true,
//   },
//   // {
//   //   label: '建筑面积',
//   //   prop: 'buildArea',
//   //   // width: 220,
//   //   showOverflowTooltip: true,
//   // },
//   {
//     label: '分摊系数',
//     prop: 'shareRatioBase',
//     // width: 220,
//     showOverflowTooltip: true,
//   },
//   {
//     label: '自动系数',
//     prop: 'shareRatioBase',
//     // width: 220,
//     showOverflowTooltip: true,
//   },
//   {
//     label: '手动系数',
//     prop: 'shareRatioBase',
//     render: (h, { row }) => {
//       return row.isEdit ? (
//         <div
//           style={{
//             display: 'flex',
//             justifyContent: 'space-between',
//             alignItems: 'center',
//           }}
//         >
//           <el-input
//             v-model={row.shareRatioBase}
//             onChange={(value) => {
//               row.shareRatioBase = value;
//               row.isEdit = false;
//             }}
//             onBlur={() => {
//               row.isEdit = false;
//             }}
//             style={{
//               display: 'flex',
//               flex: '0.9',
//             }}
//           ></el-input>
//           <i
//             class="el-icon-check pointer"
//             onClick={() => {
//               row.isEdit = false;
//             }}
//           ></i>
//         </div>
//       ) : (
//         <div
//           style={{
//             display: 'flex',
//             alignItems: 'center',
//           }}
//         >
//           <span
//             style={{
//               display: 'flex',
//               flex: '0.6',
//             }}
//           >
//             {row.shareRatioBase}
//           </span>
//           <i
//             class="el-icon-edit-outline pointer"
//             onClick={() => {
//               row.isEdit = true;
//             }}
//           ></i>
//         </div>
//       );
//     },
//     showOverflowTooltip: true,
//   },
//   {
//     label: '复合系数',
//     prop: 'shareRatioBase',
//     // width: 220,
//     showOverflowTooltip: true,
//   },
//   {
//     label: '分摊比例',
//     prop: 'shareRatioBase',
//     // width: 220,
//     showOverflowTooltip: true,
//   },
// ]);
// // 指定项目用量
// export const COLUMNS_LIST_USAGE = Object.freeze([
//   {
//     label: '楼栋单元',
//     prop: 'buildUnitName',
//     showOverflowTooltip: true,
//   },
//   {
//     label: '楼层',
//     prop: 'floorNo',
//     showOverflowTooltip: true,
//   },
//   {
//     label: '房间号',
//     prop: 'roomNo',
//     showOverflowTooltip: true,
//   },
//   // {
//   //   label: '收费项',
//   //   prop: 'productChargeName',
//   //   showOverflowTooltip: true,
//   // },
//   {
//     label: '用量',
//     prop: 'productChargeName',
//     showOverflowTooltip: true,
//   },
//   {
//     label: '分摊系数',
//     prop: 'productChargeName',
//     showOverflowTooltip: true,
//   },
//   {
//     label: '自动系数',
//     prop: 'productChargeName',
//     showOverflowTooltip: true,
//   },
//   {
//     label: '手动系数',
//     prop: 'productChargeName',
//     showOverflowTooltip: true,
//   },
//   {
//     label: '复合系数',
//     prop: 'productChargeName',
//     showOverflowTooltip: true,
//   },
//   {
//     label: '分摊比例',
//     prop: 'productChargeName',
//     showOverflowTooltip: true,
//   },
// ]);

// 指定项目用量 添加
export const COLUMNS_USAGE_ADD = Object.freeze([
  {
    label: '楼栋单元',
    prop: 'buildUnitName',
    // width: 220,
    showOverflowTooltip: true,
  },
  {
    label: '楼层',
    prop: 'floorNo',
    // width: 220,
    showOverflowTooltip: true,
  },
  {
    label: '房间号',
    prop: 'roomNo',
    // width: 220,
    showOverflowTooltip: true,
  },
]);

// 除指定项目用量外 添加
export const COLUMNS_OTHER_ADD = Object.freeze([
  {
    label: '楼栋单元',
    prop: 'buildUnitName',
    // width: 220,
    showOverflowTooltip: true,
  },
  {
    label: '楼层',
    prop: 'floorNo',
    // width: 220,
    showOverflowTooltip: true,
  },
  {
    label: '房间号',
    prop: 'roomNo',
    // width: 220,
    showOverflowTooltip: true,
  },
  {
    label: '建筑面积',
    prop: 'buildArea',
    // width: 220,
    showOverflowTooltip: true,
  },
]);

// 仪表列表
export const COLUMNS_METER_LIST = Object.freeze([
  {
    type: 'selection',
  },
  {
    label: '空间名称',
    prop: 'spaceName',
    // width: 120,
    showOverflowTooltip: true,
  },
  {
    label: '空间类型',
    prop: 'spaceTypeText',
    // width: 300,
    showOverflowTooltip: true,
  },
  {
    label: '仪表号',
    prop: 'meterNo',
    // width: 50,
    showOverflowTooltip: true,
  },
  {
    label: '仪表标识',
    prop: 'meterTag',
    // width: 80,
    showOverflowTooltip: true,
  },
  {
    label: '仪表分类',
    prop: 'meterTypeText',
    // width: 170,
    showOverflowTooltip: true,
  },
  {
    label: '业务分类',
    prop: 'businessTypeText',
    // width: 170,
    showOverflowTooltip: true,
  },
]);
// 仪表新增列表
export const COLUMNS_METER_ADD_LIST = Object.freeze([
  {
    type: 'selection',
    selectable: (row) => !row.relationResult,
  },
  {
    label: '空间名称',
    prop: 'spaceName',
    // width: 120,
    showOverflowTooltip: true,
  },
  {
    label: '空间类型',
    prop: 'spaceTypeText',
    // width: 300,
    showOverflowTooltip: true,
  },
  {
    label: '仪表号',
    prop: 'meterNo',
    // width: 50,
    showOverflowTooltip: true,
  },
  {
    label: '仪表标识',
    prop: 'meterTag',
    // width: 80,
    showOverflowTooltip: true,
  },
  {
    label: '仪表分类',
    prop: 'meterTypeText',
    // width: 170,
    showOverflowTooltip: true,
  },
  {
    label: '业务分类',
    prop: 'businessTypeText',
    // width: 170,
    showOverflowTooltip: true,
  },
  {
    label: '分摊方案',
    prop: 'shareRuleText',
    // width: 170,
    showOverflowTooltip: true,
  },
]);
