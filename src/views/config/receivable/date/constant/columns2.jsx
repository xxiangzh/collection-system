import { VXETable } from 'vxe-table';
import { DATE } from '@/enums/commonEnum';

let vm = null;
const sendThis = (_this) => {
  vm = _this;
};
VXETable.renderer.mixin({
  changeClick: {
    renderDefault(h, renderOpts, params) {
      const { row } = params;
      return (
        <div>
          <el-button type="text" size="medium" on-click={() => vm.handleTable('edit', row)}>
            修改
          </el-button>
        </div>
      );
    },
  },
});
export default {
  sendThis,
  COLUMNS: [
    {
      title: '物业项目',
      field: 'projectName',
    },
    {
      title: '生成应收时间',
      field: 'generateTime',
      formatter: ({ cellValue }) => {
        const [generateDate, generateTime] = cellValue ? cellValue.split(' ') : ['', ''];
        return `${DATE[generateDate]?.label} ${generateTime ?? ''}`;
      },
    },
    {
      title: '通知单推送日',
      field: 'paymentNoticeDate',
      formatter: ({ cellValue }) => {
        return `${DATE[cellValue]?.label}`;
      },
    },
    {
      title: '不计违约金天数',
      field: 'penalExemptionDayNum',
    },
    {
      title: '违约金结算周期',
      field: 'penalSettlePeriodText',
    },
    {
      title: '应收生成周期',
      field: 'periodText',
    },
    {
      title: '操作',
      width: '100',
      cellRender: {
        name: 'changeClick',
      },
    },
  ],
};
