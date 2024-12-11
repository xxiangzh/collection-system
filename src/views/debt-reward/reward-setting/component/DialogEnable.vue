<template>
  <el-dialog :title="dialogData.title" lock-scroll class="normal-dialog" :visible.sync="dialogData.show">
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="80px"
    />
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" :loading="loading">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import Api from '../service/api';

  export default {
    name: 'DialogEnable',
    props: ['dialogData'],
    data() {
      return {
        listTypeInfo: {},
        formData: {
          ref: null,
          data: {},
          rules: {},
          btnList: [],
          fieldList: [],
        },
        loading: false,
      };
    },
    created() {
      this.formData.fieldList =
        this.dialogData.type === 'enable'
          ? [
              {
                label: '启用时间',
                value: 'enabledTime',
                type: 'date',
                required: true,
                el: {
                  type: 'date',
                  clearable: false,
                  format: 'yyyy-MM-dd',
                  'value-format': 'yyyy-MM-dd',
                },
              },
            ]
          : [
              {
                label: '结束时间',
                value: 'disabledTime',
                type: 'date',
                required: true,
                el: {
                  type: 'date',
                  clearable: false,
                  format: 'yyyy-MM-dd',
                  'value-format': 'yyyy-MM-dd',
                },
              },
            ];
    },
    methods: {
      ...mapActions('table', ['getTableData']),

      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                try {
                  this.loading = true;
                  await Api.baseApi(
                    {
                      ...this.dialogData.data,
                      ...this.formData.data,
                      isEnabled: !this.dialogData.data.isEnabled,
                    },
                    'updateStatus'
                  );
                  this.$message.success('操作成功');
                  this.$emit('input', false);
                  this.getTableData();
                } finally {
                  this.loading = false;
                }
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
<style lang="scss" scoped>
  .normal-dialog::v-deep .el-dialog {
    width: fit-content;
  }
</style>
