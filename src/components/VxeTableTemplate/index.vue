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
      ref="xTable1"
    >
      <slot></slot>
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
  export default {
    name: 'VxeTableTemplate',
    props: {
      align: {
        type: String,
        default: 'left',
      },
      maxHeight: {
        type: [String, Number],
        defalut: 1000,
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
    data() {
      return {
        vxeData: [],
        tablePage: {
          pageNo: 1,
          pageSize: 100,
        },
        total: 0,
        scrollFlag: false,
      };
    },
    watch: {
      tableData(val) {
        this.vxeData = [...val];
        this.total = val.length;
      },
      pageData: {
        handler(val) {
          console.log(val);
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
