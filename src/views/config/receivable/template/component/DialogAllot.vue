<template>
  <el-dialog
    title="分配模板"
    lock-scroll
    class="normal-dialog"
    width="500px"
    :visible.sync="visible"
    @close="$emit('input', false)"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfoList"
      :btnList="formData.btnList"
      @handleClick="handleClick"
      inline
      labelWidth="auto"
    />
    <elm-table border :columns="columns" :data="tableData" style="width: 100%" :highlight-current-row="false" />
    <span slot="footer" class="flex-center">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick>确 认</el-button>
      <el-button @click="$emit('input', false)">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  export default {
    name: 'DialogForm',
    props: {
      tableData: {
        type: Array,
        default: () => [],
      },
    },
    data() {
      return {
        visible: true,
        listTypeInfoList: {},
        formData: {
          ref: null,
          data: {
            projectName: '',
          },
          rules: {},
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
          fieldList: [
            {
              label: '物业项目',
              value: 'projectName',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              type: 'button',
              className: 'form-item--btns',
            },
          ],
        },
        columns: [
          {
            type: 'selection',
          },
          {
            label: '物业项目',
            prop: 'projectName',
            showOverflowTooltip: true,
          },
        ],
      };
    },
    methods: {
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style scoped></style>
