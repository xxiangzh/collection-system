/* 弹窗引用其他页面 */
// 由于页面组件的 tableData、total、tableQuery, getTableData 为共用参数/方法，避免与当前页面冲突，
// 使用时在页面Table.vue 中将<elm-table/>的 data、total、listQuery，更换成 tTable、tTotal、tParams
// 且需要重写 @pageChange，方法中判断是否为dialog类型，对应使用 tPageChange 或 getTableData

import { QUERY_DATA } from '@/store/Enums';

export default {
  props: {
    showType: {
      type: String,
      default: ''
    },
    rowData: {
      type: Object,
      default: () => ({})
    },
    typeName: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      tTable: [],
      tTotal: 0,
      tParams: {...QUERY_DATA}
    };
  },
  async created() {
    this.tPageChange()
  },
  methods: {
    async tPageChange() {
      if(this?.showType === 'dialog') {
        const { records, total } = await this.getTableData({
          typeName: this.typeName,
          isResetData: true,
          params: {
            ...this.tParams,
            ...this.rowData,
          }
        })
        this.tTable = records
        this.tTotal = total
      }
    }
  }
}