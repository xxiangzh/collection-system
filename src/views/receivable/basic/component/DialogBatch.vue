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
        <template v-slot:form-aa>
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
        <el-button type="primary" @click="handleClick('save')">确认</el-button>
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

        dialogVisible: true,
        listTypeInfo: {
          monthList: {},
        },
        form: {},
        formData: {
          ref: null,
          rules: {},
          fieldList: [
            {
              label: '收费对象',
              value: 'aa',
              type: 'slot',
            },
            {
              label: '应收月份',
              value: 'bb',
              type: 'select',
              required: true,
              list: 'monthList',
              defaultProps: {
                label: 'label',
                value: 'value',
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
          case 'batchRecoil':
            title = '批量反冲';
            break;
          case 'batchGenRec':
            title = '批量生成应收';
            break;
          default:
            break;
        }
        return title;
      },
    },
    created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
      };
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),

      handleCheckChange(data, checked, indeterminate) {
        if(checked) {
          if(this.$refs.chargeObjTree.store.nodesMap[data.id].level === 1) {
            this.$refs.chargeObjTree.store.nodesMap[data.id].loadData(() => {
              this.$refs.chargeObjTree.store.nodesMap[data.id].expanded = true;
              let { childNodes } = this.$refs.chargeObjTree.store.nodesMap[data.id]
              this.$refs.chargeObjTree.setCheckedNodes([ 
                ...this.$refs.chargeObjTree.getCheckedNodes(true),
                ...childNodes.map(item => {
                  return {...item.data};
                })
              ])
            })
          } else {
            console.log('ddd', data);
          }
        }
      },
      async loadNode(node, resolve) {
        switch (node.level) {
          // 楼栋
          case 0:
            const buildingsList = await this.getSelectData({
              apiName: 'buildingsList',
              params: { projectId: this.updateRow.projectId },
              format: false,
            });
            return resolve(buildingsList);
          // 楼栋下的收费对象
          case 1:
            const data = await fetch(
              {
                ...node.data,
                buildingId: node.data.id,
                chargeObjectType: 'PLANHOUSE',
              },
              'chargeObjList'
            );
            return resolve(
              data.map((item) => {
                return {
                  ...item,
                  name: `${item.buildingUnitName}-${item.roomNo}`,
                  leaf: true,
                };
              })
            );
          default:
            break;
        }
        // else if (node.level === 1) {
        //   const floorList = await this.getSelectData({
        //     apiName: 'floorList',
        //     params: { id: node.data.id },
        //     format: false
        //   })
        //   console.log(floorList);
        //   return resolve(floorList.map(item => {
        //     return {
        //       ...item,
        //       leaf: true
        //     }
        //   }));
        // }

        // if (node.level > 3) return resolve([]);

        // var hasChild;
        // if (node.data.name === 'region1') {
        //   hasChild = true;
        // } else if (node.data.name === 'region2') {
        //   hasChild = false;
        // } else {
        //   hasChild = true;
        // }

        // setTimeout(() => {
        //   var data;
        //   if (hasChild) {
        //     data = [{
        //       name: 'zone' + this.count++
        //     }, {
        //       name: 'zone' + this.count++
        //     }];
        //   } else {
        //     data = [];
        //   }

        //   resolve(data);
        //   console.log(data);
        // }, 500);
      },

      // 处理表单点击事件
      handleClick(evName) {
        console.log(111, this.$refs.chargeObjTree.getCheckedNodes(true));

        switch (evName) {
          case 'save':
            this.formData.ref.validate((valid) => {
              if (valid) {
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
