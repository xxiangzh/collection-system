<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog share-new-dialog"
    :visible.sync="dialogVisible"
    width="450px"
    @close="handleClick('cancel')"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      @handleEvent="handleEvent"
      @handleClick="handleClick"
      label-width="140px"
    >
      <!-- :disabled="disabled" -->
      <!-- :btnList="formData.btnList" -->
      <template v-slot:form-isEnable>
        <el-radio v-for="(i, index) in listType.orList" :key="index" v-model="formData.data.isEnable" :label="i.value">{{
          i.label
        }}</el-radio>
      </template>
      <template v-slot:form-isUseMeter>
        <el-radio v-for="(i, index) in listType.orList" :key="index" v-model="formData.data.isUseMeter" :label="i.value">{{
          i.label_1
        }}</el-radio>
      </template>
    </elm-form>
    <span slot="footer" class="dialog-footer">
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
        return { ...this.listTypeInfo, orList: OR_NUM };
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
<style lang="scss">
  .share-new-dialog {
    .el-dialog__body {
      padding: 30px 0 0 0;
    }
  }
</style>
