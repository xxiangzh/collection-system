import { NewDATE, OR } from '@/enums/commonEnum';

let vm = null;
const sendThis = (_this) => {
  vm = _this;
};

export default {
  sendThis,
  COLUMNS: [
    {
      title: '物业项目',
      field: 'projectName',
    },
    {
      title: '起计周期',
      field: 'startPeriodTypeText',
    },
    {
      title: '起计月份',
      field: 'startMonthText',
    },
    {
      title: '起计日期',
      field: 'startDate',
      formatter: ({ cellValue }) => {
        const [generateDate1, generateDate2] = cellValue ? cellValue.split(' ') : ['', ''];
        return `${NewDATE[`${generateDate1}`]?.label || ''} ${generateDate2 ?? ''}`;
      },
    },
    {
      title: '违约金基数',
      field: 'baseTypeText',
    },
    {
      title: '违约金结算周期',
      field: 'settleTypeText',
    },
    {
      title: '减免本月违约金',
      field: 'deductionFlag',
      render: (h, { row }) => (
        <span>
          {row.settleType === 'DAY'
            ? OR[row.deductionFlag == null && row.changeFlag != null ? false : row.deductionFlag]?.label ?? '-'
            : '-'}
        </span>
      ),
    },
    {
      title: '操作',
      fixed: 'right',
      width: 100,
      render: (h, { row }) => {
        const BTN_ARR = {
          update: (
            <el-button type="text" size="medium" onClick={() => vm.handleTable('edit', row)}>
              修改
            </el-button>
          )
        }
        const SHOW_BTN_ARR = vm.getPermissionBtn(Object.keys(BTN_ARR).filter((i) => BTN_ARR[i]));
        return vm.TableHandleMore(h, BTN_ARR, SHOW_BTN_ARR);
      },
    },
  ],
};
