<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="450px"
  >
    <div class="link-dialog">
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :btnList="formData.btnList"
        :list-type-info="listTypeInfo"
        label-width="110px"
        @handleClick="handleClick"
      >
        <template v-slot:form-isEnabled>
          <el-radio v-for="(i, index) in listTypeInfo.orList" :key="index" v-model="form.isEnabled" :label="i.value"
            >{{ i.label }}
          </el-radio>
        </template>
      </elm-form>
    </div>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { ISENABLEDLIST } from '@/enums/commonEnum';
  import { useProject } from '@/hooks/event/useProject';
  import { RULES, FIELD_LIST_BANKING, BTN_LIST } from '../constant/fields.jsx';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
      selectList: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          citysList: [],
          banksList: [],
          orList: ISENABLEDLIST,
        },
        form: {
          projectId: '',
          projectName: '',
          bankCity: '',
          bankCode: '',
          bankName: '',
          collectionCode: '',
          agentOrgNo: '',
          shopperNo: '',
          shopperName: '',
          shopperAccount: '',
          collectionTime: '',
          collectionOrg: 'FINANCE_UNION',
          signWebUrl: '',
          isEnabled: false,
        },
        formData: {
          ref: null,
          rules: RULES,
          btnList: BTN_LIST,
          fieldList: FIELD_LIST_BANKING,
        },
      };
    },
    computed: {
      dialogTitle() {
        return '金融联';
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
        projectId: useProject().projectId,
        projectName: useProject().projectName,
        shopperPasswordReset: this.updateRow.shopperPassword,
      };
      this.listTypeInfo = {
        ...this.listTypeInfo,
        ...this.selectList,
      };
    },
    methods: {
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                this.form.bankName = this.listTypeInfo.banksList[this.form.bankCode]?.label;
                await this.handleSave({
                  params: {
                    ...this.form,
                  },
                  text: this.updateRow.id ? '修改成功' : '新建成功',
                });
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
