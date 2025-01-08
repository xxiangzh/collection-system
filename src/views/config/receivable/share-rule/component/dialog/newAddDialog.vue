<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog share-new-dialog form-dialog"
    :visible.sync="dialogVisible"
    width="444px"
    @close="handleClick('cancel')"
    operationIgnoreId
  >
    <ApproveAlert :code="'SHARE_RULE_UPDATE'"></ApproveAlert>
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listType"
      @handleEvent="handleEvent"
      @handleClick="handleClick"
      label-width="124px"
      :disabled="disabled"
    >
    </elm-form>
    <span slot="footer" class="dialog-footer" v-if="!disabled">
      <el-button type="primary" size="small" @click="handleClick('save')">确认</el-button>
      <el-button size="small" @click="dialogVisible = false">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { OR_NUM } from '@/enums/commonEnum';
  import { useProject } from '@/hooks/event/useProject';
  // import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { RULES, FIELD_LIST } from '../../constant/dialogFields';
  import { REVERSE_OR } from '../../constant/enums';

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
    computed: {
      dialogTitle() {
        return this.updateRow?.isEdit ? '修改分摊方案' : `新建分摊方案`;
      },
      listType() {
        return { ...this.listTypeInfo, orList: OR_NUM, reverseOrList: REVERSE_OR };
      },
      // isEditFieldList() {
      //   if (this.updateRow?.isEdit) {
      //     FIELD_LIST.forEach((item) => {
      //       if (item.value === 'projectId') {
      //         item.el.disabled = true;
      //       }
      //     });
      //   }
      //   return FIELD_LIST;
      // },
      disabled() {
        return this.updateRow?.detail;
      },
    },
    data() {
      return {
        dialogVisible: true,

        formData: {
          ref: null,
          rules: RULES,
          // btnList: BTN_LIST,
          fieldList: FIELD_LIST,
          data: {
            projectId: '', // 物业项目
            projectName: '',
            shareRuleName: '', // 分摊方案名称
            // shareRuleCode: '', // 分摊方案编码
            shareRuleWay: '', // 分摊基数类型
            shareRuleType: '', // 分摊方式
            productId: '', // 分摊值计入
            isEnable: 0, // 是否生效
            isUseMeter: 0, // 是否走表
            productChargeId: undefined, // 指定项目收费项
            isExcludeEmpty: true,
          },
        },
      };
    },
    watch: {},
    async mounted() {
      const { projectId, projectName } = await useProject();
      this.formData.data = {
        ...this.formData.data,
        projectId,
        projectName,
        ...this.updateRow,
      };
      this.handleItemShow(this.formData.data.shareRuleType);
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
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
                      projectName: undefined,
                    },
                    configParams: {
                      approveCode: 'SHARE_RULE_UPDATE',
                    },
                  });
                } else {
                  this.$operationLog.setEditStatus(0);
                  await this.handleSave({
                    params: {
                      ...this.formData.data,
                      projectName: undefined,
                    },
                    configParams: {
                      approveCode: 'SHARE_RULE_SAVE',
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

      // 处理表单选择
      async handleEvent(ev, value) {
        if (ev === 'shareRuleType') {
          this.handleItemShow(value);
        }
      },
      // 处理表单item项的显示与隐藏
      handleItemShow(value) {
        FIELD_LIST.forEach((item) => {
          if (item.value === 'productChargeId') {
            item.show = value === 'METER_USAGE';
          }
        });
      },
    },
  };
</script>
