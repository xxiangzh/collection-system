<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="455px"
  >
    <div class="link-dialog">
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :btnList="formData.btnList"
        :list-type-info="listTypeInfo"
        label-width="120px"
        @handleClick="handleClick"
        @handleEvent="handleChange"
      >
        <template v-slot:form-isEnabled>
          <el-radio v-for="(i, index) in listTypeInfo.orList" :key="index" v-model="form.isEnabled" :label="i.value"
            >{{ i.label }}
          </el-radio>
        </template>
      </elm-form>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { ISENABLEDLIST } from '@/enums/commonEnum';
  import { RULES, FIELD_LIST } from '../constant/fields.jsx';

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
          accountTypeList: [],
          bankList: [],
          paySubChannelList: [],
          orList: ISENABLEDLIST,
          payingChannelList: [],
        },
        form: {
          accountType: '',
          accountName: '',
          bankCode: '',
          accountNo: '',
          userName: '',
          password: '',
          isEnabled: true,
          paySubChannel: '',
          payChannel: '',
        },
        formData: {
          ref: null,
          rules: RULES,
          btnList: [],
          fieldList: FIELD_LIST,
        },
      };
    },
    computed: {
      dialogTitle() {
        return this.updateRow?.isEdit ? '修改收款账户' : '新建收款账户';
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
      };
      this.listTypeInfo = {
        ...this.listTypeInfo,
        ...this.selectList,
      };
      this.handleChange('accountType', this.form.accountType);
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      handleChange(evName, value) {
        console.log(evName, value);
        if (evName === 'accountType') {
          switch (value) {
            case 'BANK':
              this.formData.fieldList[4].show = true;
              this.formData.fieldList[6].show = false;
              this.formData.fieldList[7].show = false;
              break;
            case 'WECHAT':
            case 'ALIPAY':
              this.formData.fieldList[4].show = false;
              this.formData.fieldList[6].show = true;
              this.formData.fieldList[7].show = true;
              break;
            default:
              break;
          }
        }
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                this.form.bankName = this.listTypeInfo.bankList[this.form.bankCode]?.label;
                // 修改
                if (this.updateRow?.isEdit) {
                  await this.handleUpdate({
                    params: {
                      ...this.form,
                      id: this.updateRow.id,
                    },
                  });
                } else {
                  await this.handleSave({
                    params: {
                      ...this.form,
                    },
                  });
                }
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
