<template>
  <div>
    <el-dialog
      v-show="!dialogProgress"
      @close="handleClick('cancel')"
      :title="dialogTitle"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogVisible"
      :width="isBatchTreeAll ? '568px' : '500px'"
    >
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        @handleClick="handleClick"
        label-width="80px"
        :class="curType"
      >
        <template v-slot:form-chargeObjects>
          <component
            :is="isBatchTreeAll ? 'BatchTreeAll' : 'BatchTree'"
            ref="batchTree"
            :leafApi="'chargeobjectlist'"
            @checkChange="checkChange"
            :updateRow="{ projectId: updateRow.searchFormData.projectId }"
          />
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
  import BatchTree from '@/components/BatchTree/index.vue';
  import BatchTreeAll from '@/components/BatchTree/BatchTreeAll.vue';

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
      BatchTreeAll,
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
              required: this.updateRow.dialogAction !== 'batchPrint' && this.updateRow.dialogAction !== 'batchGenRec',
              type: 'slot',
              show: this.updateRow.dialogAction !== 'handleRec',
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
                style: 'width: 340px',
                'picker-options': {
                  disabledDate: (time) => {
                    return this.updateRow.dialogAction === 'handleRec'
                      ? (new Date(time).getFullYear() === new Date().getFullYear() &&
                          new Date(time).getMonth() > new Date().getMonth()) ||
                          new Date(time).getFullYear() > new Date().getFullYear()
                      : !(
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
            this.dialogTitle = '批量打印当月通知单';
            break;
          case 'handleRec':
            this.dialogTitle = '手动生成应收';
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
      // 计费对象是否用有公区的
      isBatchTreeAll() {
        return this.curType === 'batchPrint' || this.curType === 'batchGenRec';
      },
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
        this.form.chargeObjects = this.isBatchTreeAll
          ? this.$refs.batchTree.getCheckedNodes()
          : this.$refs.batchTree.$refs.chargeObjTree.getCheckedNodes(true);
        this.formData.ref.validateField('chargeObjects');
      },
      // 处理表单点击事件
      handleClick(evName) {
        this.curProgressType = evName;
        switch (evName) {
          case 'handleRec':
          case 'batchGenRec':
            this.formData.ref.validate(async (valid) => {
              if (evName === 'batchGenRec' && this.form.chargeObjects.length === 0) {
                return this.$message.warning('请选择计费对象');
              }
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
                                customerId: item.customerId,
                                customerType: item.customerType,
                              };
                            }),
                      projectId: this.updateRow.searchFormData.projectId,
                      receivableMonth: this.form.receivableMonth,
                      whole: evName === 'handleRec' ? true : this.form.whole,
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
          case 'batchPrint':
            this.formData.ref.validate(async (valid) => {
              if (this.form.chargeObjects.length === 0) {
                return this.$message.warning('请选择计费对象');
              }
              if (valid) {
                try {
                  const params = {
                    chargeObjectList: this.form.chargeObjects.map((item) => {
                      return {
                        chargeObjectId: item.chargeObjectId,
                        chargeObjectType: item.chargeObjectType,
                        customerId: item.customerId,
                        customerType: item.customerType,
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
                  this.handleClick('cancel');
                  window.open(urls.href, '_blank');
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
          case 'handleRec':
          case 'batchGenRec':
            this.$message.success('生成成功');
            this.$emit('input', false);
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
  .normal-dialog::v-deep .el-dialog__footer {
    margin: 0;
  }
  ::v-deep .el-form.batchGenRec > .el-form-item,
  ::v-deep .el-form.batchPrint > .el-form-item {
    > .el-form-item__label[for='chargeObjects'] {
      display: none;
      + .el-form-item__content {
        margin-left: 0 !important;
      }
    }
  }
</style>
