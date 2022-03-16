<template>
  <div>
    <el-dialog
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
          <div style="max-height: 336px; overflow: auto; min-height: 60px; border: 1px solid #ddd; padding: 15px 0">
            <el-tree
              ref="chargeObjTree"
              :props="props"
              :load="loadNode"
              node-key="id"
              lazy
              @check-change="handleCheckChange"
              show-checkbox
            >
            </el-tree>
          </div>
        </template>
      </elm-form>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('save')" v-if="curType === 'batchGenRec'">确认</el-button>
        <el-button type="primary" @click="handleClick('recoil')" v-if="curType === 'batchRecoil'">反冲</el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { fetch } from '../service/interactors.js';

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
        props: {
          label: 'name',
          isLeaf: 'leaf',
        },
        curType: '',
        dialogTitle: '',
        dialogVisible: true,
        listTypeInfo: {},
        form: {
          whole: false
        },
        formData: {
          ref: null,
          rules: {},
          fieldList: [
            {
              label: '收费对象',
              value: 'chargeObjects',
              type: 'slot',
            },
            {
              label: '应收月份',
              value: 'receivableMonth',
              type: 'date',
              required: true,
              el: {
                type: 'month',
                'value-format': 'yyyy-MM-dd'
              }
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
      }
    },
    created() {
      this.curType = this.updateRow.dialogAction
      this.form = {
        ...this.form,
        ...this.updateRow,
      };
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      loadChild(data) {
        let childList = []
        this.$refs.chargeObjTree.store.nodesMap[data.id].loadData(() => {
          // this.$refs.chargeObjTree.store.nodesMap[data.id].expanded = true;
          let { childNodes } = this.$refs.chargeObjTree.store.nodesMap[data.id]
          childList = childNodes
          this.$refs.chargeObjTree.setCheckedNodes([ 
            ...this.$refs.chargeObjTree.getCheckedNodes(true),
            ...childNodes.map(item => {
              return {...item.data};
            })
          ])
          this.form.chargeObjects = this.$refs.chargeObjTree.getCheckedNodes(true)
        })
        return childList
      },
      async handleCheckChange(data, checked, indeterminate) {
        if(checked) {
          if(this.$refs.chargeObjTree.store.nodesMap[data.id].level === 1) {
            this.form.whole = true
            await this.loadChild(data)
            await this.loadChild(data).forEach(item => this.loadChild(item.data))
          }
          else if(this.$refs.chargeObjTree.store.nodesMap[data.id].level === 2) {
            await this.loadChild(data)
          } else {
            this.form.chargeObjects = this.$refs.chargeObjTree.getCheckedNodes(true)
          }
        } else {
          if(this.$refs.chargeObjTree.store.nodesMap[data.id].level === 1) {
            this.form.whole = false
          }
          this.form.chargeObjects = this.$refs.chargeObjTree.getCheckedNodes(true)
        }
      },
      async loadNode(node, resolve) {
        switch (node.level) {
          case 0:
            return resolve([{ name: '全部', id: 1 }])
          // 楼栋
          case 1:
            const buildingsList = await this.getSelectData({
              apiName: 'buildingsList',
              params: { projectId: this.updateRow.projectId },
              format: false,
            });
            return resolve(buildingsList);
          // 楼栋下的收费对象
          case 2:
            const data = await fetch(
              {
                ...node.data,
                buildingId: node.data.id,
              },
              'chargeObjList'
            );
            return resolve(
              data.map((item) => {
                return {
                  ...item,
                  name: `${item.buildingUnitName}-${item.roomNo}`,
                  chargeObjectName: `${item.buildingUnitName}-${item.roomNo}`,
                  chargeObjectId: item.id,
                  leaf: true,
                };
              })
            );
          default:
            break;
        }
      },

      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                await fetch(this.form, 'batchCreate')
                this.$message.success('生成成功')
                this.$emit('input', false);
              }
            });
            break;
          case 'recoil':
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
                    await fetch(
                      {
                        businessCode: 100101,
                        chargeObjectList: this.form.chargeObjects,
                        projectId: this.form.projectId,
                        // receivableMonth: formatTime(new Date()),
                        receivableMonth: this.form.receivableMonth,
                      },
                      'recoil'
                    );
                    this.curType = 'batchGenRec'
                    this.$forceUpdate()
                  }
                  done();
                },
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
