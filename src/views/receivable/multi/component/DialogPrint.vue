<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="400px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      label-position="left"
      label-width="auto"
      @handleEvent="handleEvent"
    />
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick> 确认 </el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { fetch } from '../service/interactors';

  export default {
    name: 'DialogPrint',
    props: ['dialogData'],
    data() {
      return {
        dialogVisible: false,
        listTypeInfo: {
          contractIdListAll: [],
        },
        contractList: [],
        lastSelectList: [],
        // 表单数据
        formData: {
          ref: null,
          data: {
            contractIdList: [],
          },
          rules: {},
          fieldList: [
            {
              label: '合同名称',
              value: 'contractIdList',
              type: 'select',
              list: 'contractIdListAll',
              event: 'contractIdList',
              required: true,
              defaultProps: {
                label: 'labelName',
                value: 'contractId',
              },
              el: {
                multiple: true,
                clearable: true,
                filterable: true,
                'collapse-tags': true,
                placeholder: '请选择需套打的合同（多选）',
              },
            },
          ],
        },
      };
    },
    methods: {
      handleEvent(ev, val) {
        switch (ev) {
          case 'contractIdList':
            if (val.includes('whole')) {
              // 当前集合包括“全部”，
              if (this.lastSelectList.length !== this.listTypeInfo.contractIdListAll.length) {
                // 若 当前选中集合(即变动前集合)长度不等于全部选项集合长度 时，
                if (val.length !== this.listTypeInfo.contractIdListAll.length) {
                  // 若 新的集合val长度不等于全部选项长度，则全部补全到当前集合。（此时的操作是想选中全部）
                  this.formData.data.contractIdList = this.listTypeInfo.contractIdListAll.map((i) => i.contractId);
                }
              } else {
                // 若 当前选中集合(即变动前集合)长度等于全部选项集合长度 时，（此时的操作是想去掉某个选项）
                this.formData.data.contractIdList.shift('whole');
              }
            } else if (!val.includes('whole')) {
              // 当前集合不包括“全部”，
              if (this.lastSelectList.includes('whole')) {
                // 若 当前选中集合(即变动前集合)包含“全部”，则清空（此时的操作是反选“全部”）
                this.formData.data.contractIdList = [];
              } else if (val.length === this.listTypeInfo.contractIdListAll.length - 1) {
                // 若 新的集合val长度等于全部选项长度，则加上“全部”（此时的操作是选择了的选项刚好是全部选项）
                this.formData.data.contractIdList.unshift('whole');
              }
            }
            this.lastSelectList = this.formData.data.contractIdList;
            break;
          default:
            break;
        }
      },
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            try {
              const params = {
                ...this.formData.data,
                contractIdList: this.formData.data.contractIdList.filter((i) => i !== 'whole'),
              };
              const urls = this.$router.resolve({
                name: 'template',
                query: {
                  params: JSON.stringify(params),
                  type: 'PAYMENT_NOTICE',
                  title: '收费通知单',
                  autoPrint: true,
                  batchPrint: true,
                  api: 'contractNoticeBatchPrint',
                },
              });
              this.handleClick('cancel');
              window.open(urls.href, '_blank');
            } catch (error) {
              console.log(error);
            }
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
    },
    created() {
      this.$nextTick(async () => {
        this.dialogVisible = true;
        const [multiList, rentList] = await Promise.all([
          fetch({ projectId: this.dialogData.data.projectId }, 'multiList'),
          fetch({ projectId: this.dialogData.data.projectId }, 'rentList'),
        ]);
        this.contractList = [...multiList, ...rentList].map((item) => {
          const { contractName, contractNo } = item;
          return {
            ...item,
            labelName: `${contractName} (${contractNo})`,
          };
        });
        this.listTypeInfo.contractIdListAll = [
          {
            labelName: '全部',
            contractId: 'whole',
          },
          ...this.contractList,
        ];
      });
    },
  };
</script>
