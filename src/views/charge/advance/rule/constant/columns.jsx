import { isNum } from '@/utils/validate';

export const COLUMNS = [
  {
    label: '物业项目',
    prop: 'projectName',
    showOverflowTooltip: true,
  },
  {
    label: '收费类别',
    prop: 'categoryName',
    showOverflowTooltip: true,
  },
  {
    label: '收费项',
    prop: 'productName',
    showOverflowTooltip: true,
  },
  {
    label: '收费计算方式',
    prop: 'feeRuleName',
    showOverflowTooltip: true,
  },
  {
    label: '排序',
    prop: 'deductOrder',
    showOverflowTooltip: true,
    render: (h, { row, column }) => {
      if(row?.isEdit) {
        return (
          <el-input
            type="text"
            value={row[column.property]}
            placeholder="请输入排序"
            onInput={(val) => {
              if((val !== '-' && isNum(val) && val > 0) || val === '') {
                val = val.slice(0, 5).replace(/\./, '')
                row[column.property] = val !== '' ? parseFloat(val) : val
              }
            }}
          />
        )
      } else {
        return <div>{row[column.property]}</div>
      }
    }
  },
  {
    label: '是否支持预收扣款',
    prop: 'isDeduct',
    showOverflowTooltip: true,
    render: (h, { row, column }) => {
      if(row?.isEdit) {
        return (
          <el-radio-group 
            value={row[column.property]}
            onInput={(val) => {
              row[column.property] = val
            }}>
            <el-radio label={true}>是</el-radio>
            <el-radio label={false}>否</el-radio>
          </el-radio-group>
        )
      } else {
        return <div>{row[column.property] ? '是' : '否'}</div>
      }
    }
  },
];
