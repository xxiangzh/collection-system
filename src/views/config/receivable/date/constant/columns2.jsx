import { NewDATE, AllDATE } from '@/enums/commonEnum';

let vm = null;
const sendThis = (_this) => {
  vm = _this;
};
export default {
  sendThis,
  COLUMNS: [
    // {
    //   type: 'expand',
    //   width: 60,
    //   render: (h, { row }) => {
    //     // console.log(row);
    //     return (
    //       <ul>
    //         <li>1</li>
    //       </ul>
    //     );
    //   },
    // },
    {
      title: '物业项目',
      field: 'projectName',
    },
    {
      title: '应收生成周期',
      field: 'periodText',
    },
    {
      title: '应收生成月份',
      field: 'generateMonth',
      formatter: ({ cellValue }) => {
        return `第${cellValue}个月`;
      },
    },
    {
      title: '生成应收日期',
      field: 'generateDate',
      formatter: ({ cellValue }) => {
        const [generateDate1, generateDate2] = cellValue ? cellValue.split(' ') : ['', ''];
        return `${NewDATE[`${generateDate1}`]?.label || ''} ${generateDate2 ?? ''}`;
      },
    },
    {
      title: '按月生成日期',
      field: 'meterGenerateDate',
      formatter: ({ cellValue }) => {
        const [generateDate1, generateDate2] = cellValue ? cellValue.split(' ') : ['', ''];
        return `${NewDATE[`${generateDate1}`]?.label || ''} ${generateDate2 ?? ''}`;
      },
    },
    {
      title: '通知单推送日',
      field: 'paymentNoticeDate',
      formatter: ({ cellValue }) => {
        return `${
          cellValue
            ?.split(',')
            .filter((_) => _?.trim())
            .map((v) => AllDATE[v].label)
            .join(',') ?? ''
        }`;
      },
    },
    {
      title: '操作',
      width: '70',
      fixed: 'right',
      render: (h, { row }) => {
        const BTN_ARR = {
          update: (
            <el-button type="text" size="medium" on-click={() => vm.handleTable('edit', row)}>
              修改
            </el-button>
          ),
        };
        const SHOW_BTN_ARR = vm.getPermissionBtn(Object.keys(BTN_ARR).filter((i) => BTN_ARR[i]));
        return vm.TableHandleMore(h, BTN_ARR, SHOW_BTN_ARR);
      },
    },
  ],
};
