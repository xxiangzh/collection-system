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
      label-width="122px"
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
  import { FIELD_LIST } from '../constant/fields.jsx';
  import { DATE, OR } from '@/enums/commonEnum';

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
          banksList: [],
          collectionDateList: DATE,
          orList: OR,
        },
        form: {
          projectId: '',
          projectName: '',
          shopperNo: '',
          shopperName: '',
          shopperAccount: '',
          shopperPassword: '',
          shopperPasswordReset: '',
          collectionDate: '',
          collectionOrg: 'GUANGZHOU_UNION',
          isEnabled: false,
          collectionTime: null,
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
        collectionDateArr: [this.updateRow.collectionDate, this.updateRow.collectionDate2, this.updateRow.collectionDate3].filter(
          (i) => i
        ),
      };
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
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
