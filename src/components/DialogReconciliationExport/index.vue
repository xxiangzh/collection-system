<template>
  <el-dialog
    @close="handleClick('cancel')"
    title="导出交易对账"
    lock-scroll
    class="normal-dialog form-dialog"
    :visible.sync="dialogVisible"
    width="372px"
    append-to-body
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      label-width="52px"
    />
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick :loading="saveLoading">确认</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { useProject } from '@/hooks/event/useProject';
  import Api from './service/api';
  import { downloadFile } from '@/utils/util';

  export default {
    name: 'DialogReconciliationExport',
    props: ['updateRow'],
    data() {
      return {
        dialogVisible: false,
        saveLoading: false,
        formData: {
          ref: null,
          data: {},
          rules: [],
          fieldList: [
            {
              label: '日期',
              value: 'timeList',
              type: 'date',
              required: true,
              el: {
                clearable: true,
                type: 'daterange',
                valueFormat: 'yyyy-MM-dd HH:mm:ss',
                'default-time': ['00:00:00', '23:59:59'],
                'start-placeholder': '开始日期',
                'end-placeholder': '结束日期',
              },
            },
          ],
        },
      };
    },
    methods: {
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                try {
                  this.saveLoading = true;
                  const {
                    timeList: [startTime, endTime],
                  } = this.formData.data;
                  const params = {
                    startTime,
                    endTime,
                    projectId: useProject().projectId,
                    ...this.updateRow,
                  };
                  const res = await Api.exportApi(params, 'reconciliationExport');
                  downloadFile(res);
                  if (res?.data?.type !== 'application/json') {
                    this.$message.success('导出成功');
                    this.handleClick('cancel');
                  } else {
                    this.saveLoading = false;
                  }
                } catch (error) {
                  this.saveLoading = false;
                }
              }
            });

            break;
          case 'cancel':
            this.dialogVisible = false;
            setTimeout(() => {
              this.saveLoading = false;
              this.$emit('input', false);
            }, 500);
            break;
          default:
            break;
        }
      },
    },
    created() {
      this.$nextTick(async () => {
        this.dialogVisible = true;
      });
    },
  };
</script>
