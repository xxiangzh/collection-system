<template>
  <div>
    <el-dialog
      @close="handleClick('cancel')"
      :title="`${dialogTitle}读数更新`"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogVisible"
      width="400px"
      top="300px"
    >
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        @handleClick="handleClick"
        label-width="80px"
      />
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('save')">确认</el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {},
        form: {},
        formData: {
          ref: null,
          rules: {},
          fieldList: [
            {
              label: '上期读数',
              value: 'aa',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            {
              label: '本期读数',
              value: 'bb',
              type: 'input',
              required: true,
            },
            {
              label: '用量',
              value: 'cc',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            {
              label: '金额',
              value: 'dd',
              type: 'input',
              el: {
                disabled: true,
              },
            },
          ],
        },
      };
    },
    computed: {
      dialogTitle() {
        let title = '';
        switch (this.updateRow.dialogAction) {
          case '电费':
            title = '电表';
            break;
          case '水费':
            title = '水表';
            break;
          default:
            break;
        }
        return title;
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
      };
    },
    methods: {
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate((valid) => {
              if (valid) {
                this.$emit('update:meterData', this.form);
                this.$emit('input', false);
              }
            });
            break;
          case 'cancel':
            this.formData.ref.resetFields();
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
<style scoped>
  ::v-deep .el-dialog__footer {
    margin: 0;
  }
</style>
