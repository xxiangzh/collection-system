<template>
  <el-dialog :title="dialogData.title" lock-scroll class="normal-dialog" :visible.sync="dialogData.show">
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      :label-width="dialogData.type === 'disable' ? '80px' : '110px'"
    />
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" :loading="loading">提交</el-button>
      <el-button @click="$emit('input', false)">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import Api from '../service/api';

  export default {
    name: 'DialogForm',
    props: ['dialogData'],
    data() {
      return {
        loading: false,
        listTypeInfo: {
          monthCloseProjectList: [],
        },
        formData: {
          ref: null,
          data: {
            projectId: '',
            closeMonth: '',
            periodStartTime: '',
          },
          rules: {},
          btnList: [],
          fieldList: [
            {
              label: '物业项目',
              value: 'projectId',
              type: 'select',
              list: 'monthCloseProjectList',
              required: true,
              defaultProps: {
                label: 'projectName',
                value: 'projectId',
              },
              el: {},
            },
            {
              label: '月结启用月份',
              value: 'closeMonth',
              type: 'date',
              required: true,
              show: this.dialogData.type === 'enable',
              el: {
                type: 'month',
                clearable: false,
                format: 'yyyy-MM',
                'value-format': 'yyyy-MM',
              },
            },
            {
              label: '月结开始时间',
              value: 'periodStartTime',
              type: 'date',
              required: true,
              show: this.dialogData.type === 'enable',
              el: {
                type: 'datetime',
                clearable: false,
                format: 'yyyy-MM-dd HH:mm:ss',
                'value-format': 'yyyy-MM-dd HH:mm:ss',
              },
            },
          ],
        },
      };
    },
    async created() {
      const { data: monthCloseProjectList } = await Api.baseApi(
        { projectIsEnabled: this.dialogData.type === 'disable' },
        'monthCloseProjectList'
      );
      this.listTypeInfo.monthCloseProjectList = monthCloseProjectList;
    },
    methods: {
      ...mapActions('table', ['getTableData']),

      handleClick(ev) {
        switch (ev) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                try {
                  this.loading = true;
                  await Api.baseApi(
                    {
                      ...this.formData.data,
                      isEnabled: this.dialogData.type === 'enable',
                    },
                    'projectEnable'
                  );
                  this.$message.success('操作成功');
                  this.$emit('input', false);
                  this.loading = false;
                  await this.getTableData();
                } finally {
                  this.loading = false;
                }
              }
            });
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  ::v-deep .el-dialog {
    width: fit-content;
  }
</style>
