<template>
  <div>
    <el-dialog
      v-show="!dialogProgress"
      @close="handleClick('cancel')"
      :title="dialogTitle"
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
      >
        <template v-slot:form-chargeObjects>
          <BatchTree ref="batchTree" @checkChange="checkChange" :updateRow="updateRow" />
        </template>
      </elm-form>
      <span slot="footer" class="dialog-footer">
        <el-button
          type="primary"
          @click="handleClick(curType)"
          v-if="curType !== 'batchRecoil'"
          :loading="btnLoading"
          v-preventReClick
          >确认</el-button
        >
        <el-button type="primary" @click="handleClick('recoil')" v-if="curType === 'batchRecoil'" :loading="btnLoading"
          >反冲</el-button
        >
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
    <DialogProgress :show="dialogProgress" :isComplete="isProgressComplete" @after="afterProgressComplete" />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import DialogProgress from '@/components/Dialog-progress/index.vue';
  import { formatTime } from '@/utils/util';
  import { fetch } from '../service/interactors.js';
  import BatchTree from './BatchTree.vue';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    components: {
      DialogProgress,
      BatchTree,
    },
    data() {
      return {
        dialogProgress: false,
        isProgressComplete: false,
        curProgressType: '',
        btnLoading: false,
        curType: '',
        dialogTitle: '',
        dialogVisible: true,
        form: {
          whole: false,
          receivableMonth: formatTime(new Date(new Date().getFullYear(), new Date().getMonth(), 1), '{y}-{m}-{d}'),
          chargeObjects: [],
        },
        formData: {
          ref: null,
          rules: {},
          fieldList: [
            {
              label: '计费对象',
              value: 'chargeObjects',
              required: true,
              type: 'slot',
            },
            {
              label: '应收月份',
              value: 'receivableMonth',
              type: 'date',
              show: this.updateRow.dialogAction !== 'batchPrint',
              required: true,
              el: {
                type: 'month',
                'value-format': 'yyyy-MM-dd',
                'picker-options': {
                  disabledDate: (time) => {
                    return !(
                      new Date(time).getFullYear() === new Date().getFullYear() &&
                      new Date(time).getMonth() === new Date().getMonth()
                    );
                  },
                },
              },
            },
          ],
        },
      };
    },
    watch: {
      curType(val) {
        switch (val) {
          case 'batchRecoil':
            this.dialogTitle = '批量反冲';
            break;
          case 'batchGenRec':
            this.dialogTitle = '批量生成应收';
            break;
          case 'batchPrint':
            this.dialogTitle = '套打';
            break;
          default:
            break;
        }
      },
    },
    computed: {
      ...mapState({
        params: (state) => state.common.tableQuery,
      }),
    },
    async created() {
      this.curType = this.updateRow.dialogAction;
      this.form = {
        ...this.form,
        ...this.updateRow,
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      checkChange(data, checked) {
        if (data.id === '全部') {
          this.form.whole = checked;
        }
        this.form.chargeObjects = this.$refs.batchTree.$refs.chargeObjTree.getCheckedNodes(true);
        this.formData.ref.validateField('chargeObjects');
      },
      // 处理表单点击事件
      handleClick(evName) {
        this.curProgressType = evName;
        switch (evName) {
          case 'batchGenRec':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                try {
                  this.btnLoading = true;
                  this.dialogProgress = true;
                  await fetch(
                    {
                      chargeObjects:
                        this.form.whole === true
                          ? [{}]
                          : this.form.chargeObjects.map((item) => {
                              return {
                                chargeObjectId: item.chargeObjectId,
                                chargeObjectName: item.chargeObjectName,
                                chargeObjectType: item.chargeObjectType,
                              };
                            }),
                      projectId: this.updateRow.searchFormData.projectId,
                      receivableMonth: this.form.receivableMonth,
                      whole: this.form.whole,
                    },
                    'batchCreate',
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
          case 'recoil':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                const tips =
                  '执行反冲后，此账单将作废，实收金额将冻结，并在新账单生成后转入并结算；为避免应收遗漏，请在反冲后立即重新生成应收，确认此操作吗？';
                this.$confirm(tips, '提示', {
                  confirmButtonText: '确定',
                  cancelButtonText: '取消',
                  customClass: 'danger-msg',
                  center: true,
                  roundButton: true,
                  beforeClose: async (act, instance, done) => {
                    if (act === 'confirm') {
                      instance.confirmButtonLoading = true;
                      done();
                      try {
                        this.btnLoading = true;
                        this.dialogProgress = true;
                        await fetch(
                          {
                            businessCode: 100101,
                            chargeObjectList: this.form.chargeObjects.map((item) => {
                              return {
                                chargeObjectId: item.chargeObjectId,
                                chargeObjectType: item.chargeObjectType,
                              };
                            }),
                            projectId: this.updateRow.searchFormData.projectId,
                            receivableMonth: this.form.receivableMonth,
                          },
                          'recoil',
                          {
                            timeout: 60 * 1000,
                            retry: 0,
                          }
                        );
                        this.isProgressComplete = true;
                        instance.confirmButtonLoading = false;
                      } catch (error) {
                        this.btnLoading = false;
                        this.dialogProgress = false;
                        this.isProgressComplete = false;
                        instance.confirmButtonLoading = false;
                      }
                    } else {
                      done();
                    }
                  },
                });
              }
            });
            break;
          case 'batchPrint':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                try {
                  const params = {
                    chargeObjectList: this.form.chargeObjects.map((item) => {
                      return {
                        chargeObjectId: item.chargeObjectId,
                        chargeObjectType: item.chargeObjectType,
                      };
                    }),
                    projectId: this.updateRow.searchFormData.projectId,
                  };
                  const urls = this.$router.resolve({
                    name: 'template',
                    query: {
                      params: JSON.stringify(params),
                      type: 'PAYMENT_NOTICE',
                      title: '收费通知单',
                      autoPrint: true,
                      batchPrint: true,
                      api: 'normalNoticeBatchPrint',
                    },
                  });
                  if (this.form.chargeObjects.length > 1) {
                    const printNum = this.form.chargeObjects.length;
                    const text = `批量打印${printNum || 'x'}份${printNum >= 100 ? '，可能等待时间较长' : ''}`;
                    this.$confirm(text, '确认', {
                      customClass: 'danger-msg',
                      center: true,
                    })
                      .then(async () => {
                        this.handleClick('cancel');
                        window.open(urls.href, '_blank');
                      })
                      .catch(() => {});
                  } else {
                    this.handleClick('cancel');
                    window.open(urls.href, '_blank');
                  }
                } catch (error) {
                  console.log(error);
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
      afterProgressComplete() {
        this.dialogProgress = false;
        this.btnLoading = false;
        switch (this.curProgressType) {
          case 'batchGenRec':
            this.$message.success('生成成功');
            this.$emit('input', false);
            break;
          case 'recoil':
            this.$message.success('反冲成功');
            this.curType = 'batchGenRec';
            this.$forceUpdate();
            break;
          default:
            break;
        }
        this.$store.dispatch(`common/defaultQuery`, this.updateRow.searchFormData);
        this.getTableData({ params: this.params });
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
