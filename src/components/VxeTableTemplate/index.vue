<template>
  <div class="page_wrap">
    <vxe-table
      auto-resize
      :align="align"
      :data="vxeData"
      border="full"
      :max-height="maxHeight + 'px'"
      v-loading="isLoading"
      :row-config="{ isHover: true }"
      :column-config="{ resizable: true }"
      :tooltip-config="{ showAll: true, enterable: true, contentMethod: showTooltipMethod }"
      :header-row-class-name="headerRowCalssName"
      ref="xTable"
    >
      <slot name="top"></slot>
      <vxe-table-column
        v-for="(item, index) in tableColumns"
        :key="index"
        :column-data="item"
        @checkAllClick="checkAllClick"
        @ccheckClick="ccheckClick"
      ></vxe-table-column>
    </vxe-table>
    <div class="paging_wrap" :class="{ match_scroll: scrollFlag }">
      <div class="vxe_pager_wrap">
        <vxe-pager
          border
          background
          :current-page="tablePage.pageNo"
          :page-size="tablePage.pageSize"
          :total="total"
          :layouts="['PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Sizes', 'Total']"
          :page-sizes="[100, 200, 300, 400, 500]"
          @page-change="handlePageChange"
        >
        </vxe-pager>
      </div>
    </div>
  </div>
</template>

<script>
  import VxeTableColumn from './vxeTableColumn.vue';

  export default {
    name: 'VxeTableTemplate',
    props: {
      align: {
        type: String,
        default: 'left',
      },
      pad: {
        // 外容器下内边距
        type: [String, Number],
        defalut: 0,
      },
      tableColumns: {
        type: Array,
        default: null,
      },
      tableData: {
        type: Array,
        default: null,
      },
      pageData: {
        type: Object,
        default: null,
      },
      isLoading: {
        type: Boolean,
        default: false,
      },
    },
    components: {
      VxeTableColumn,
    },
    data() {
      return {
        vxeData: [],
        tablePage: {
          pageNo: 1,
          pageSize: 100,
        },
        total: 0,
        scrollFlag: false,
        maxHeight: 0,
      };
    },
    watch: {
      tableData(val) {
        this.vxeData = [...val];
        this.total = val.length;
        this.calcMaxHeight();
      },
      pageData: {
        handler(val) {
          this.tablePage = { ...val };
        },
        deep: true,
        immediate: true,
      },
    },
    mounted() {
      setTimeout(() => {
        const ySpaceEle = document.querySelector('.vxe-body--y-space');
        this.scrollFlag = ySpaceEle.style.height ? true : false;
      }, 100);
    },
    methods: {
      /* eslint-disable-next-line */
      showTooltipMethod({ type, column, row, items, _columnIndex }) {
        // const { property } = column;
        // 重写默认的提示内容
        // if (property === 'sex') {
        //   if (type === 'header' || type === 'footer') {
        //     return null;
        //   }
        //   return row[property] ? `自定义提示内容：${row[property]}` : '';
        // }
        // 其余的单元格使用默认行为
        return '';
      },
      handlePageChange({ currentPage, pageSize }) {
        console.log(currentPage);
        this.$emit('pageChange', { pageNo: currentPage, pageSize });
      },
      headerRowCalssName() {
        return 'bg-f3';
      },
      checkAllClick() {
        this.$refs.xTable.toggleAllCheckboxRow();
        // console.log(this.$refs.xTable.getCheckboxRecords());
      },
      ccheckClick(row) {
        this.$refs.xTable.toggleCheckboxRow(row);
        // console.log(this.$refs.xTable.getCheckboxRecords());
      },
      /* 计算maxHeight */
      calcMaxHeight() {
        const windowH = document.documentElement.clientHeight;
        const topH = parseInt(document.querySelector('.page_wrap').getBoundingClientRect().top, 10);
        // 15的table-content内边距，50分页高度
        this.maxHeight = windowH - topH - this.pad - 50;
      },
    },
  };
</script>

<style lang="scss" scoped>
  .page_wrap {
    width: 100%;
    height: 100%;
    .paging_wrap {
      background-color: #fff;
      padding-left: 1px;
      box-sizing: border-box;
      height: 50px;
      &.match_scroll {
        padding-right: 10px;
        background-color: #f0f2f5;
      }
      .vxe_pager_wrap {
        width: 100%;
        height: 100%;
        background-color: #fff;
        display: flex;
        align-items: center;
        justify-content: flex-end;
      }
    }
  }
</style>
<style></style>
