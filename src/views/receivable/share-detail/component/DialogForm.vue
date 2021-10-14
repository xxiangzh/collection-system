<template>
  <el-dialog
    title="分摊计算"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="402px"
    @close="handleClick('cancel')"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      :btnList="formData.btnList"
      @handleClick="handleClick"
      label-width="100px"
    >
      <template v-slot:form-receivableDate>
        <el-date-picker
          v-model="formData.data.receivableDate"
          value-format="yyyy-MM"
          @change="handleChangeDate"
          type="month"
          placeholder="选择月"
        >
        </el-date-picker>
      </template>
    </elm-form>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProjectList } from '@/hooks/event/useProject';
  import { FIELD_LIST, RULES, BTN_LIST } from '../constant/shareDialogFields.js';
  import { generateShare } from '../service/interactors';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    computed: {},
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          projectList: {}, // 物业项目
          shareRuleList: {}, // 分摊方案
        },

        formData: {
          ref: null,
          fieldList: FIELD_LIST,
          rules: RULES,
          btnList: BTN_LIST,

          data: {
            projectId: '', // 物业项目
            shareRuleId: '', // 分摊方案
            receivableDate: '', // 月份
          },
        },
      };
    },
    watch: {},
    async created() {
      this.getSelect();
    },
    mounted() {
      this.formData.data = { ...this.updateRow };
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),

      async getSelect() {
        // 物业项目
        const { projectId, projectList } = await useProjectList(this.formData.data);
        this.listTypeInfo.projectList = projectList;
        this.formData.data.projectId = projectId;
        // 分摊方案
        this.listTypeInfo.shareRuleList = await this.getSelectData({
          apiName: 'getShareRuleList',
          params: { projectId },
        });
      },
      handleChangeDate(val) {
        this.formData.data.receivableDate = val;
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                await generateShare({
                  ...this.formData.data,
                });
                // }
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
