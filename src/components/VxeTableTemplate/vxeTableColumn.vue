<template>
  <vxe-column
    :field="columnData.field"
    :title="columnData.title"
    :type="columnData.type"
    :index="columnData.index"
    :width="columnData.width"
    :fixed="columnData.fixed"
    :align="columnData.align || 'left'"
    :header-align="columnData.headerAlign || 'left'"
    :class-name="columnData.className"
    :header-class-name="columnData.headerClassName"
    :formatter="columnData.formatter"
  >
    <template #header="{ row, column, seq, checked, indeterminate, disabled }">
      <row-render
        v-if="innerData.renderHeader"
        :scope="{ row, column, seq, checked, indeterminate, disabled }"
        :render="innerData.renderHeader"
      ></row-render>
      <span v-else>{{ column.title }}</span>
    </template>
    <template v-if="columnData.type === 'checkbox'" #checkbox="{ row, column, seq, checked, indeterminate, disabled }">
      <row-render :scope="{ row, column, seq, checked, indeterminate, disabled }" :render="innerData.render"></row-render>
    </template>
    <!-- inputNumber -->
    <!-- 字段： -->
    <!-- minOppositeField 取该字段的值的相反数为最小值 -->
    <!-- inputLimitProps 输入限制参数 -->
    <template v-else-if="columnData.type === 'inputNumber'" #default="{ row }">
      <el-input-number
        :controls="false"
        :min="
          columnData.minOppositeField
            ? Big(0).minus(row[columnData.minOppositeField]).toNumber()
            : columnData.el
            ? columnData.el.min
            : -Infinity
        "
        v-model="row[columnData.field]"
        v-inputLimit="columnData.inputLimitProps"
        v-bind="columnData.el"
        @input="$emit('updateFooter')"
      />
    </template>
    <!-- input -->
    <template v-else-if="columnData.type === 'input'" #default="{ row }">
      <el-input v-model="row[columnData.field]" v-bind="columnData.el" />
    </template>
    <!-- date -->
    <template v-else-if="columnData.type === 'date'" #default="{ row }">
      <el-date-picker v-model="row[columnData.field]" v-bind="columnData.el" style="width: 100%" />
    </template>
    <!-- slot -->
    <template v-else-if="columnData.type === 'slot'">
      <slot :name="columnData.field"></slot>
    </template>
    <!-- render -->
    <template v-else #default="{ row, column, seq }">
      <row-render :scope="{ row, column, seq }" :render="innerData.render"></row-render>
    </template>
    <template v-if="columnData.children">
      <vxe-table-column v-for="(col, index) in columnData.children" :key="index" :columnData="col"> </vxe-table-column>
    </template>
  </vxe-column>
</template>

<script lang="jsx">
  import RowRender from './rowRender.vue';
  import forced from './forced.jsx';

  export default {
    props: {
      columnData: {
        type: Object,
        default: () => {},
      },
    },
    computed: {
      innerData() {
        return { ...this.columnData };
      },
    },
    watch: {
      columnData: {
        handler(val) {
          if (this.innerData.formatter) {
            this.innerData.render = (h, { row, column }) => {
              return <span>{this.innerData.formatter({ cellValue: row[column.property] })}</span>;
            };
            return;
          }
          if (this.innerData.type) {
            this.innerData.renderHeader = this.innerData.renderHeader || forced[this.innerData.type]?.renderHeader.bind(this);
            this.innerData.render = this.innerData.render || forced[this.innerData.type]?.renderCell.bind(this);
            return;
          }
          if (!val.render) {
            this.innerData.render = (h, { row, column }) => {
              return <span>{row[column.property]}</span>;
            };
          }
        },
        immediate: true,
        deep: true,
      },
    },
    components: {
      RowRender,
    },
    mounted() {},
  };
</script>

<style lang="scss" scoped>
  .vxe-cell {
    .el-input-number--small,
    .el-date-editor.el-input {
      width: 100%;
    }
  }
</style>
