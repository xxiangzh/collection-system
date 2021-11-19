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
  import { useDictionary } from '@/hooks/data/useDictsData.js';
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
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          accountTypeList: [],
          bankList: [],
          paySubChannelList: [],
          orList: ISENABLEDLIST,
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
      this.listTypeInfo.accountTypeList = await useDictionary('ACCTTP');
      this.listTypeInfo.bankList = await this.getSelectData({ apiName: 'bankList', alias: { label: 'name', value: 'code' } });
      this.listTypeInfo.paySubChannelList = await useDictionary('PAYSCH');
      console.log(this.listTypeInfo.bankList, 'this.listTypeInfo.paySubChannelList');
      this.form = {
        ...this.form,
        ...this.updateRow,
      };
      console.log(this.form);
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
              this.formData.fieldList[3].show = true;
              this.formData.fieldList[5].show = false;
              this.formData.fieldList[6].show = false;
              break;
            default:
              this.formData.fieldList[3].show = false;
              this.formData.fieldList[5].show = true;
              this.formData.fieldList[6].show = true;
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
