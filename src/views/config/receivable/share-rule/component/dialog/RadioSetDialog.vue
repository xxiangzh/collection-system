<template>
  <el-dialog
    title="设置系数"
    lock-scroll
    class="normal-dialog"
    append-to-body
    :visible.sync="radioVisible"
    width="450px"
    @close="handleClick('cancel')"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      label-width="140px"
    >
      <!-- @handleClick="handleClick" -->
    </elm-form>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" size="small" @click="handleClick('save')">保 存</el-button>
      <el-button size="small" @click="radioVisible = false">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { RULES, RADIO_FIELD_LIST } from '../../constant/dialogFields';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
      listTypeInfo: {
        type: Object,
        default: () => {
          return {
            projectList: [], // 物业项目
            shareValueList: [], // 分摊值计入
            shareWayList: {}, // 分摊基数类型
            shareTypeList: [], // 分摊方式
            feesCategoriesList: [],
          };
        },
      },
    },
    computed: {},
    data() {
      return {
        radioVisible: true,

        formData: {
          ref: null,
          rules: RULES,
          fieldList: RADIO_FIELD_LIST,
          data: {
            projectId: '', // 物业项目
            projectName: '',
            shareRuleName: '', // 分摊方案名称
            // shareRuleCode: '', // 分摊方案编码
            shareRuleWay: '', // 分摊基数类型
            shareRuleType: '', // 分摊方式
            productId: '', // 分摊值计入
            isEnable: 0, // 是否生效
          },
        },
      };
    },
    mounted() {},
    methods: {
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                // 修改
                if (this.updateRow?.isEdit) {
                  await this.handleUpdate({
                    params: {
                      ...this.formData.data,
                      shareRuleId: this.updateRow.shareRuleId,
                    },
                  });
                } else {
                  await this.handleSave({
                    params: {
                      ...this.formData.data,
                    },
                  });
                }
                this.$emit('input', false);
              }
            });
            break;
          case 'cancel':
            console.log('cancel');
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
<style lang="scss">
  .share-new-dialog {
    .el-dialog__body {
      padding: 30px 0 0 0;
    }
  }
</style>
