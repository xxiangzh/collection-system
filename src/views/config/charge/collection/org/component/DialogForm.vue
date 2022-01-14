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
        <!-- <template v-slot:form-isEnabled>
          <el-radio v-for="(i, index) in listTypeInfo.orList" :key="index" v-model="form.isEnabled" :label="i.value"
            >{{ i.label }}
          </el-radio>
        </template> -->
      </elm-form>
    </div>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { ISENABLEDLIST } from '@/enums/commonEnum';
  import { useProject } from '@/hooks/event/useProject';
  import { FIELD_LIST, BTN_LIST } from '../constant/fields.jsx';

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
        dialogVisible: true,
        listTypeInfo: {
          orList: ISENABLEDLIST,
          banksList: [],
        },
        form: {
          projectId: '',
          projectName: '',
          shopperNo: '',
          shopperName: '',
          shopperAccount: '',
          shopperPassword: '',
          shopperPasswordReset: '',
          collectionTime: '',
          collectionOrg: 'GUANGZHOU_UNION',
          isEnabled: false,
        },
        formData: {
          ref: null,
          rules: {
            shopperPasswordReset: [
              {
                validator: (_, value, callback) => {
                  if (!value) callback('请再次输入密码');
                  if (value !== this.form.shopperPassword) {
                    callback('密码输入不一致');
                  }
                  callback();
                },
              },
            ],
          },
          btnList: BTN_LIST,
          fieldList: FIELD_LIST,
        },
      };
    },
    computed: {
      dialogTitle() {
        return '广州银联';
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
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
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
