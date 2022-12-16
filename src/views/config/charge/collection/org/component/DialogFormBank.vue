<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="450px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      label-width="110px"
      @handleClick="handleClick"
      @handleEvent="handleEvent"
    />
    <span slot="footer">
      <el-button type="primary" @click="handleClick('save')">确定</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { RULES, FIELD_LIST_BANKING } from '../constant/fields.jsx';
  import { DATE } from '@/enums/commonEnum';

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
          collectionDateList: DATE,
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
          collectionDate: '',
          collectionOrg: 'FINANCE_UNION',
          signWebUrl: '',
          isEnabled: false,
        },
        formData: {
          ref: null,
          rules: RULES,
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
        collectionDateArr: [this.updateRow.collectionDate, this.updateRow.collectionDate2, this.updateRow.collectionDate3].filter(
          (i) => i
        ),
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
      handleEvent(ev) {
        switch (ev) {
          case 'collectionDateArr':
            const [collectionDate = '', collectionDate2 = '', collectionDate3 = ''] = this.form.collectionDateArr;
            this.form = {
              ...this.form,
              collectionDate,
              collectionDate2,
              collectionDate3,
            };
            break;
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
