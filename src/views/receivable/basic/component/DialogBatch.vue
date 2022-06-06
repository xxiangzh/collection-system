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
        :list-type-info="listTypeInfo"
        @handleClick="handleClick"
        label-width="80px"
      >
        <template v-slot:form-chargeObjects>
          <div
            style="max-height: 336px; overflow: auto; min-height: 60px; border: 1px solid #ddd; padding: 15px 0"
            v-loading="treeLoading"
          >
            <el-tree
              v-show="!treeLoading && treeShow"
              ref="chargeObjTree"
              :props="props"
              :data="treeData"
              @check-change="checkChange"
              node-key="id"
              show-checkbox
            />
            <el-empty description="暂无数据" :image-size="100" v-if="!treeLoading && !treeShow" />
          </div>
        </template>
      </elm-form>
      <span slot="footer" class="dialog-footer">
        <el-button
          type="primary"
          @click="handleClick('save')"
          v-if="curType === 'batchGenRec'"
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
    },
    data() {
      return {
        dialogProgress: false,
        isProgressComplete: false,
        curProgressType: '',
        props: {
          label: 'name',
          isLeaf: 'leaf',
        },
        btnLoading: false,
        treeLoading: true,
        treeShow: true,
        treeData: [],
        curType: '',
        dialogTitle: '',
        dialogVisible: true,
        listTypeInfo: {},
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
              required: true,
              el: {
                type: 'month',
                'value-format': 'yyyy-MM-dd',
                // 'picker-options': {
                //   disabledDate: (time) => {
                //     return !(
                //       new Date(time).getFullYear() === new Date().getFullYear() &&
                //       new Date(time).getMonth() === new Date().getMonth()
                //     );
                //   },
                // },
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

      const buildingsListPromise = this.getSelectData({
        apiName: 'buildingsList',
        params: { projectId: this.updateRow.searchFormData.projectId },
        format: false,
      });
      const parksListPromise = this.getSelectData({
        apiName: 'parksList',
        params: { projectId: this.updateRow.searchFormData.projectId },
        format: false,
      });
      const buildingsList = await buildingsListPromise;
      const parksList = await parksListPromise;

      const finalBuildList = await Promise.all([
        ...parksList.map(async (it) => {
          const parklotList = await this.getSelectData({
            apiName: 'parklotList',
            params: { projectId: this.updateRow.searchFormData.projectId, parkId: it.id },
            format: false,
          });

          return {
            ...it,
            children: parklotList.map((item) => {
              return {
                ...item,
                name: item.no,
                chargeObjectId: item.id,
                chargeObjectType: 'EXCLUSIVELOT',
                chargeObjectName: item.no,
                leaf: true,
              };
            }),
          };
        }),
        ...buildingsList.map(async (it) => {
          const cList = await fetch(
            {
              ...it,
              buildingId: it.id,
            },
            'chargeObjList'
          );
          return {
            ...it,
            children: cList.map((item) => {
              return {
                ...item,
                name: item.buildingUnitName ? `${item.buildingUnitName}-${item.roomNo}` : item.roomNo,
                chargeObjectName: item.buildingUnitName ? `${item.buildingUnitName}-${item.roomNo}` : item.roomNo,
                leaf: true,
              };
            }),
          };
        }),
      ]);
      this.treeData = [{ name: '全部', id: '全部', children: finalBuildList.filter((i) => i.children.length > 0) }];
      this.$nextTick(() => {
        this.treeLoading = false;
        this.treeShow = finalBuildList.length !== 0;
        this.$refs.chargeObjTree.store.nodesMap['全部'].expanded = true;
      });
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('table', ['getTableData']),
      checkChange(data, checked) {
        if (data.id === '全部') {
          this.form.whole = checked;
        }
        this.form.chargeObjects = this.$refs.chargeObjTree.getCheckedNodes(true);
        this.formData.ref.validateField('chargeObjects');
      },
      // 处理表单点击事件
      handleClick(evName) {
        this.curProgressType = evName;
        switch (evName) {
          case 'save':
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
          case 'save':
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
