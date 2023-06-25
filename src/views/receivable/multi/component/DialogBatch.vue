<template>
  <div>
    <el-dialog
      v-show="!dialogProgress"
      @close="handleClick('cancel')"
      :title="dialogData.title"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogVisible"
      width="400px"
    >
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        @handleClick="handleClick"
        label-width="80px"
      />
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('save')" :loading="btnLoading" v-preventReClick>确认</el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
    <DialogProgress :show="dialogProgress" :isComplete="isProgressComplete" @after="afterProgressComplete" />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { formatTime } from '@/utils/util';
  import { fetch } from '../service/interactors.js';
  import DialogProgress from '@/components/Dialog-progress/index.vue';

  export default {
    name: 'DialogBatch',
    props: ['dialogData'],
    components: {
      DialogProgress,
    },
    data() {
      return {
        dialogProgress: false,
        isProgressComplete: false,
        curProgressType: '',
        btnLoading: false,
        dialogTitle: '',
        dialogVisible: false,
        form: {
          receivableMonth: formatTime(new Date(new Date().getFullYear(), new Date().getMonth(), 1), '{y}-{m}-{d}'),
        },
        formData: {
          ref: null,
          rules: {},
          fieldList: [
            {
              label: '应收月份',
              value: 'receivableMonth',
              type: 'date',
              required: true,
              el: {
                clearable: false,
                type: 'month',
                'value-format': 'yyyy-MM-dd',
                'picker-options': {
                  disabledDate: (time) => {
                    return (
                      (new Date(time).getFullYear() === new Date().getFullYear() &&
                        new Date(time).getMonth() > new Date().getMonth()) ||
                      new Date(time).getFullYear() > new Date().getFullYear()
                    );
                  },
                },
              },
            },
          ],
        },
      };
    },
    computed: {
      ...mapState({
        params: (state) => state.common.tableQuery,
      }),
    },
    async created() {
      this.$nextTick(async () => {
        this.dialogVisible = true;
      });
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                try {
                  this.btnLoading = true;
                  this.dialogProgress = true;
                  await fetch(
                    {
                      projectId: this.dialogData.data.projectId,
                      receivableMonth: this.form.receivableMonth,
                    },
                    'batchCreateMulti',
                    {
                      timeout: 180 * 1000,
                      retry: 0,
                    }
                  );
                  this.isProgressComplete = true;
                } catch (error) {
                  this.btnLoading = false;
                  this.dialogProgress = false;
                  this.isProgressComplete = false;
                }
              }
            });
            break;
          case 'cancel':
            this.dialogVisible = false;
            setTimeout(() => {
              this.$emit('input', false);
            }, 500);
            break;
          default:
            break;
        }
      },
      afterProgressComplete() {
        this.btnLoading = false;
        this.$emit('input', false);
        this.$message.success('生成成功');
        this.getTableData();
        this.dialogProgress = false;
        this.isProgressComplete = false;
      },
    },
  };
</script>
<style lang="scss" scoped>
  ::v-deep .el-dialog__footer {
    margin: 0;
  }
</style>
