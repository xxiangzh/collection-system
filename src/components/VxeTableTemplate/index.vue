<template>
  <div class="page_wrap">
    <vxe-table
      auto-resize
      :align="align"
      :data="vxeData"
      border="full"
      :max-height="defaultMaxHeight ? defaultMaxHeight + 'px' : undefined"
      v-loading="isLoading"
      :scroll-y="{ gt: 60 }"
      :row-config="{ isHover: true, ...rowConfig }"
      :column-config="{ resizable: true }"
      :header-row-class-name="headerRowCalssName"
      ref="xTable"
      :expand-config="{ lazy: true, loadMethod: loadContentMethod }"
      :checkbox-config="checkboxConfig"
      :show-footer="showFooter"
      :footer-method="footerMethod"
      show-overflow="tooltip"
      show-footer-overflow="tooltip"
      :radio-config="radioConfig"
      :tooltip-config="tooltipConfig"
      @radio-change="$emit('radioChange', $event)"
    >
      <slot name="top"></slot>
      <template v-for="item in tableColumns">
        <vxe-column :key="item.field" v-if="item.type === 'expand'" type="expand" :width="item.width">
          <template #content="{ row }">
            <row-render :scope="{ row }" :render="item.render"></row-render>
          </template>
        </vxe-column>
        <vxe-column v-if="item.type === 'seq'" type="seq" :title="item.title || ' '" :key="item.type" width="50"></vxe-column>
        <!-- else -->
        <vxe-table-column
          v-else
          :key="`${item.field}${item.type}`"
          :column-data="item"
          @checkAllClick="checkAllClick"
          @ccheckClick="ccheckClick"
          @updateFooter="updateFooter"
        ></vxe-table-column>
      </template>
    </vxe-table>

    <!-- 分页 -->
    <div class="paging_wrap" :class="{ match_scroll: scrollFlag }" v-if="isShowPager">
      <div class="vxe_pager_wrap">
        <el-pagination
          background
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page.sync="tablePage.pageNo"
          :page-size="tablePage.pageSize"
          :page-sizes="GLOBAL.pageSizes"
          :layout="pageLayout"
          :total="totalNum"
        />
      </div>
    </div>
  </div>
</template>

<script>
  import VxeTableColumn from './vxeTableColumn.vue';
  import RowRender from './rowRender.vue';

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
        default: 0,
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
      expandData: {
        type: [Array, Object],
        default: null,
      },
      isShowPager: {
        type: Boolean,
        default: true,
      },
      maxHeight: {
        type: Number,
        default: 0,
      },
      showFooter: {
        type: Boolean,
        default: false,
      },
      sumUpFields: {
        type: Array,
        default: () => [],
      },
      checkboxConfig: Object,
      rowConfig: {
        type: Object,
        default: () => ({}),
      },
      total: Number,
      pageLayout: {
        type: String,
        default: 'total, sizes, prev, pager, next, jumper',
      },
      radioConfig: Object,
      tooltipConfig: Object,
    },
    components: {
      VxeTableColumn,
      RowRender,
    },
    data() {
      return {
        vxeData: [],
        tablePage: {
          pageNo: 1,
          pageSize: 100,
        },
        scrollFlag: false,
        defaultMaxHeight: 0,
        sectionArr: [],
      };
    },
    computed: {
      totalNum() {
        return this.total || this.vxeData.length;
      },
    },
    watch: {
      tableData(val) {
        this.vxeData = [...val];
        this.maxHeight ? (this.defaultMaxHeight = this.maxHeight) : this.calcMaxHeight();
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
      loadContentMethod() {
        /* 
          两种方式实现：
            1、需要展开的数据和分页数据一起返回,直接在jsx的render函数生成
            2、需要通过接口调用展开数据就在vux中创建action,接收到数据
            给row赋值之后再return promise
        */
        return new Promise((resolve) => {
          resolve();
        });
      },
      headerRowCalssName() {
        return 'bg-f3';
      },
      checkAllClick() {
        this.$refs.xTable.toggleAllCheckboxRow();
        this.sectionArr = this.$refs.xTable.getCheckboxRecords();
        this.$emit('selectionChange', this.sectionArr);
      },
      /* https://vxetable.cn/v3/#/table/base/selection 在示例代码中找对应api或者https://vxetable.cn/v3/#/table/api */
      ccheckClick(row) {
        this.$refs.xTable.toggleCheckboxRow(row);
        this.sectionArr = this.$refs.xTable.getCheckboxRecords();
        this.$emit('selectionChange', this.sectionArr);
      },
      clearSelected() {
        this.$refs.xTable?.clearSelected();
        this.sectionArr = [];
        this.$emit('selectionChange', this.sectionArr);
      },
      expendClick(row) {
        this.$refs.xTable.setRowExpand(row, true);
      },
      /* 计算maxHeight */
      calcMaxHeight() {
        const windowH = document.documentElement.clientHeight;
        const topH = parseInt(document.querySelector('.page_wrap').getBoundingClientRect().top, 10);
        // 15的table-content内边距，50分页高度
        this.defaultMaxHeight = windowH - topH - this.pad - 50;
      },
      // 更新表尾
      updateFooter() {
        this.$refs.xTable.updateFooter();
      },
      // 合计计算
      footerMethod({ columns, data }) {
        const sumNum = (list, field) => {
          let count = 0;
          list.forEach((item) => {
            count = this.Big(count)
              .add(Number(item[field]) ? item[field] : 0)
              .toNumber();
          });
          return count.toFixed(2);
        };
        const footerData = [
          columns.map((column, columnIndex) => {
            if (columnIndex === 0) {
              return '合计';
            }
            if (this.sumUpFields.includes(column.field)) {
              return sumNum(data, column.field);
            }
            return null;
          }),
        ];

        return footerData;
      },
      handleSizeChange(pageSize) {
        // 设置每页多少条
        this.$emit('pageChange', { pageNo: 1, pageSize });
      },
      handleCurrentChange(currentPage) {
        // 跳转第几页
        this.$emit('pageChange', { pageNo: currentPage, pageSize: this.tablePage.pageSize });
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
        background-color: #f4f4f4;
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
  ::v-deep .vxe-footer--row {
    background: #f8f8f8;
    font-weight: bold;
  }
</style>
<style>
  .vxe-table--tooltip-wrapper {
    z-index: 10000 !important;
  }
</style>
