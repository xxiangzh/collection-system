import { mapActions, mapState } from 'vuex';
import { SET_QUERY } from '@/store/mutation-types/common.js';

/* 表格勾选 */
// 使用时在页面 data 中定义 rowKey，
// 使用时需要去掉页面的 tableData，避免重写（因为需要携带 CHECKED 才可以勾选）
// tableData 如需补充其他参数，在页面中重写，子项需携带 CHECKED
// table标签上的pageChange方法改成 pageChange，需要重写时记得带上 selectByStatus 方法

export default {
  computed: {
    ...mapState({
      total: (state) => state.table.total,
      tableData: (state) => state.table.tableData.map(i => ({ ...i, CHECKED: false })),
      keywords: (state) => state.common.keywords,
      isLoading: (state) => state.common.isLoading,
    }),
    params: {
      get() {
        return this.$store.state.common.tableQuery;
      },
      set(value) {
        this.$store.commit(`common/${SET_QUERY}`, value);
      },
    },
    // 分页全选checkbox的不确定状态
    indeterminatePage() {
      const len = this.tableData.filter(i => i.CHECKED).length
      return !(len === 0 || len === Math.min(this.total, this.tableData.length))
    },
    // 分页全选checkbox状态
    checkedAllPage() {
      const len = this.tableData.filter(i => i.CHECKED).length
      return this.total > 0 && len === Math.min(this.total, this.tableData.length)
    }
  },
  data() {
    return {
      /* 表格勾选 */
      checkedAll: false,  // 所有全选checkbox状态
      selectArr: [],  // 记录勾选数据
      exceptArr: [],  // 记录非勾选数据

      /* 页面定制项默认，在页面上重写 */
      pageDiy: {
        rowCheckboxDisabled: false,
        allCheckboxDisabled: false,
      }
    };
  },
  created() {
    if(this?.showType === 'dialog') return
    this.columns = [
      {
        label: '',
        width: 55,
        fixed: 'left',
        render: (h, { row }) =>
          <el-checkbox
            disabled={this.pageDiy.rowCheckboxDisabled}
            value={row.CHECKED}
            onChange={() => {
              row.CHECKED = !row.CHECKED
              this.rowSelect(row)
            }} 
          />,
        renderHeader: (h) => 
          <div style="display: flex">
            <el-checkbox
              disabled={this.pageDiy.allCheckboxDisabled}
              style="margin: 0"
              value={this.checkedAllPage}
              indeterminate={this.indeterminatePage}
              onChange={(val) => { this.selectAllPage(val) }}
            />
              <el-dropdown placement="bottom-start">
                <i class="el-icon-arrow-down el-icon--right" style="cursor: pointer;"/>
                <el-dropdown-menu slot="dropdown">
                  <el-dropdown-item>
                    <div onClick={() => {
                      this.checkedAll = true
                      this.arrReset()
                      this.selectByStatus()
                      this.pageDiySelectAll()
                    }}>全选所有分页</div>
                  </el-dropdown-item>
                  <el-dropdown-item>
                    <div onClick={() => {
                      this.checkedAll = false
                      this.arrReset()
                      this.selectByStatus()
                      this.pageDiyReset()
                    }}>清空所有</div>
                  </el-dropdown-item>
                </el-dropdown-menu>
              </el-dropdown>
          </div>,
      },
      ...this.columns
    ]
    
  },
  watch: {
    keywords() {
      // 搜索重置勾选状态
      this.reset()
    },
    tableData() {
      this.$nextTick(() => {
        this.selectByStatus()
      })
    },
    total() {
      this.reset()
    }
  },
  methods: {
    /* 页面定制项默认，在页面上重写 */
    pageDiySelectAll() {},
    pageDiyReset() {},

    /* 页面方法 */
    ...mapActions('table', ['getTableData']),
    // 分页操作时保持勾选状态
    async pageChange() {
      this?.showType === 'dialog' ? await this.tPageChange() : await this.getTableData()
      this.selectByStatus()
    },
    // 根据列表勾选状态，保持对应勾选状态
    selectByStatus() {
      this.tableData.forEach(row => {
        const item = this.checkedAll ? this.exceptArr.find(i => i[this.rowKey] === row[this.rowKey]) : this.selectArr.find(i => i[this.rowKey] === row[this.rowKey])
        row.CHECKED = item ? item.CHECKED : this.checkedAll
      })
    },
    rowSelect(row) {
      if(this.checkedAll) {
        // 全选状态，exceptArr 记录非勾选数据
        const _index = this.exceptArr.findIndex(i => i[this.rowKey] === row[this.rowKey])
        !row.CHECKED ? this.exceptArr.push(row) : this.exceptArr.splice(_index, 1)
        // 如果非勾选的数目和总数相同
        if(this.exceptArr.length === this.total) {
          this.checkedAll = false
          this.arrReset()
        }
      } else {
        // 非全选状态，selectArr 记录勾选数据
        const _index = this.selectArr.findIndex(i => i[this.rowKey] === row[this.rowKey])
        row.CHECKED ? this.selectArr.push(row) : this.selectArr.splice(_index, 1)
        // 如果选中的数目和总数相同
        // if(this.selectArr.length === this.total) {
        //   this.checkedAll = true
        //   this.arrReset()
        // }
      }
    },
    // 勾选数组初始化
    arrReset() {
      this.selectArr = []
      this.exceptArr = []
    },
    // 分页全选状态时，勾选全选
    selectAllPage(currentAll) {
      this.tableData.forEach(row => {
        const currentChecked = row.CHECKED
        row.CHECKED = currentAll
        currentChecked !== currentAll && this.rowSelect(row)
      })
    },
    // 清空重置方法
    reset() {
      this.checkedAll = false
      this.arrReset()
    }
  },
}