<template>
  <el-row>
    <el-col :span="10">
      <elm-table
        :columns="tableColumns"
        :data="tableData"
        highlight-current-row
        :showPagination="false"
        @current-change="handleCurrentChange"
        height="550"
        row-key="id"
        class="dialogLeft"
        ref="singleTable"
        v-loading="loading"
        @selection-change="handleSelectionChange"
        @select="handleSelect"
      />
    </el-col>
    <el-col :span="14">
      <linkage-table :tableData="activeRow.detailList" :loading="loading" v-bind="$attrs" v-on="$listeners"></linkage-table>
    </el-col>
  </el-row>
</template>

<script lang="jsx">
  import LinkageTable from './LinkageTable.vue';
  import { sendObj, columns } from './columns.jsx';

  export default {
    name: 'CollectTable',
    components: {
      LinkageTable,
    },

    props: {
      tableData: {
        type: Array,
        default: () => [],
      },
      loading: {
        type: Boolean,
        default: false,
      },
      columns: {
        type: Array,
        default: () => columns,
      },
      configRules: {
        type: Object,
        default: () => ({}),
      },
    },

    data() {
      return {
        activeRow: {}, // 左侧表格高亮行
        multipleTable: [], // 左侧表格选择行
        initFlag: false,
        tableColumns: [],
      };
    },

    mounted() {
      sendObj('handleParentTable', this.handleParentTable);
      sendObj('vm', this);
    },

    watch: {
      tableData: {
        handler() {
          if (!this.initFlag) {
            this.handleParentTable();
            this.$refs.singleTable.clearSelection();
            this.activeRow = this.tableData[0];
            this.$refs.singleTable.toggleAllSelection();
            this.initFlag = true;
          }
          this.init();
        },
        deep: true,
      },
      activeRow(val) {
        sendObj('_activeRow', val);
      },
      configRules() {
        this.tableColumns = this.columns.map((i) => {
          let newItem = i;
          // 月份规则为 全选 时，禁用左边选择
          if (i.type === 'selection') {
            newItem =
              this.configRules?.monthRule === 'ALL'
                ? {
                    type: '',
                    width: 50,
                    render: (h) => {
                      return <el-checkbox checked disabled />;
                    },
                    renderHeader: (h) => {
                      return <el-checkbox checked disabled />;
                    },
                  }
                : i;
          }
          return newItem;
        });
      },
    },

    methods: {
      init() {
        if (this.tableData.length) {
          // 获取第一个详情table数据
          const activeRow = this.tableData.find((i) => i.id === this.activeRow.id);
          this.handleCurrentChange(activeRow ?? this.tableData[0] ?? {});
        } else {
          this.handleCurrentChange({});
        }
      },

      // 点击或选择左边表格行
      handleCurrentChange(row) {
        if (!row) return false;
        this.activeRow = row;
        this.setCurrent(this.activeRow);
      },

      // 设置行状态
      setCurrent(row) {
        this.$refs.singleTable.setCurrentRow(row);
      },

      // 是否已缴
      getStatusIsPay(paying, pending) {
        let isPayed;
        if (this.Big(paying).toNumber()) {
          isPayed = true;
        } else if (!this.Big(paying).toNumber() && !this.Big(pending).toNumber()) {
          isPayed = true;
        } else {
          isPayed = false;
        }
        return isPayed;
      },

      // 左侧表格选中时，选中所有右侧表格
      handleRightTableChecked(rows) {
        if (this.tableControl !== 'right') {
          // 当是左边表格选中时（为了区别右边控制左边继而控制右边的情况）
          const ids = rows.map((i) => i.id);
          this.tableData.forEach((row) => {
            row.detailList.forEach((ev) => {
              if (ev.lineType === '基本费') {
                ev.isCheckBasic = ids.includes(row.id);
              }
              if (ev.lineType === '违约金') {
                ev.isCheckPenalty = ids.includes(row.id) && !this.getStatusIsPay(ev.penalPayingAmount, ev.penalAmount);
              }
            });
          });
        }
      },

      handleParentTable() {
        this.countAmountChecked();
        this.tableData.forEach((item) => {
          item.parentChecked = false;
          item.parentChecked = item.detailList.some((el) => {
            return el.isCheckBasic || el.isCheckPenalty;
          });
          this.tableControl = 'right';
          this.$refs.singleTable.toggleRowSelection(item, item.parentChecked);
          this.tableControl = 'left';
        });
        this.$emit('action', 'payRange', 'CUSTOM');
      },

      // 多选
      handleSelectionChange(rows) {
        this.handleRightTableChecked(rows);
        this.countAmountChecked();
        this.multipleTable = rows;
        this.$emit('handleCheckedRow', rows);
        this.tableData.length === rows.length
          ? this.$emit('action', 'payRange', 'ALL')
          : this.$emit('action', 'payRange', 'CUSTOM');
      },

      // 勾选高亮当前行
      handleSelect(rows, row) {
        // 如果当前为 由早及晚
        if (this.configRules?.monthRule === 'MOR_TO_NIG') {
          // 处理左边的表格
          const isChecked = rows.findIndex((i) => i.id === row.id) !== -1;
          const currentIndex = this.tableData.findIndex((i) => i.id === row.id);
          this.tableData.forEach((item, index) => {
            if (index >= currentIndex) {
              this.$refs.singleTable.toggleRowSelection(item, isChecked);
            }
          });
          // 根据左边的选中状态，处理右边的表格
          setTimeout(() => {
            // 由于【由早及晚】处理的集合
            const morToNigArr = this.tableData.filter((_, index) => index >= currentIndex);
            // 除去【由早及晚】集合的已选集合
            const otherRows = rows.filter((it) => !morToNigArr.find((i) => it.id === i.id));
            this.handleSelectionChange(isChecked ? [...morToNigArr, ...otherRows] : otherRows);
          }, 0);
        }
      },

      countAmountChecked() {
        let amount = 0;
        this.tableData.forEach((item) => {
          item.detailList.forEach((el) => {
            if (el.isCheckBasic) {
              amount = this.Big(amount)
                .plus(el.productPendingAmount * 1)
                .toNumber();
            }
            if (el.isCheckPenalty) {
              amount = this.Big(amount)
                .plus(el.penalAmount * 1)
                .toNumber();
            }
          });
        });
        this.$emit('checkedAmount', amount);
      },
    },
  };
</script>

<style lang="scss" scoped>
  .dialogLeft {
    border-left: 1px solid #ebeef5;
    border-top: 1px solid #ebeef5;
  }
  .waring-color {
    color: #f55023;
  }
</style>
