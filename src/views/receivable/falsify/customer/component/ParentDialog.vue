<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="450px"
    @close="handleClick('cancel')"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      :btnList="formData.btnList"
      @handleClick="handleClick"
      label-width="140px"
      :disabled="disabled"
    >
      <template v-slot:form-isEnergy>
        <el-radio v-for="(i, index) in listTypeInfo.orList" :key="index" v-model="form.isEnergy" :label="i.value">{{
          i.label
        }}</el-radio>
      </template>
    </elm-form>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { OR } from '@/enums/commonEnum';
  import { RULES, BTN_LIST, FIELD_LIST } from '../constant/parentFields.js';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    computed: {
      dialogTitle() {
        if (this.updateRow?.detail) return '查看收费类别';
        return this.updateRow?.isEdit ? '修改收费类别' : `新建收费类别`;
      },
      disabled() {
        return this.updateRow?.detail;
      },
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          feesRulesList: [],
          orList: OR,
          feeCategoriesTypeList: [],
        },
        form: {
          code: '',
          isEnergy: false,
          name: '',
          type: '',
        },
        formData: {
          ref: null,
          rules: RULES,
          btnList: BTN_LIST,
          fieldList: FIELD_LIST,
        },
      };
    },
    async created() {
      if (this.updateRow?.detail) {
        this.formData.btnList = [];
      } else {
        this.formData.btnList = BTN_LIST;
      }
      this.listTypeInfo.feeCategoriesTypeList = await this.getSelectData({ apiName: 'feeCategoriesTypeList' });
    },
    mounted() {
      if (this.updateRow?.isEdit) {
        console.log(this.updateRow, 'this.updateRow');
        this.form = {
          ...this.updateRow,
        };
      }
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
                      ...this.form,
                      id: this.updateRow.id,
                    },
                  });
                  this.$emit('save');
                  this.$emit('input', false);
                } else {
                  await this.handleSave({
                    params: {
                      ...this.form,
                    },
                  });
                  this.$emit('save');
                  this.$emit('input', false);
                }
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
