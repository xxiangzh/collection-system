<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="420px"
    @close="handleClick('cancel')"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      label-width="120px"
    >
      <!-- @handleClick="handleClick" -->
      <!-- :btnList="formData.btnList" -->
      <template v-slot:form-isEnergy>
        <el-radio v-for="(i, index) in listTypeInfo.orList" :key="index" v-model="form.isEnergy" :label="i.value">{{
          i.label
        }}</el-radio>
        <div v-if="updateRow && updateRow.isEdit" class="form-text">如选否，零星收费类别选取不到该项目</div>
      </template>
      <template v-slot:form-isEnergy1>
        <el-radio v-for="(i, index) in listTypeInfo.orList" :key="index" v-model="form.isEnergy" :label="i.value">{{
          i.label
        }}</el-radio>
      </template>
    </elm-form>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { OR } from '@/enums/commonEnum';
  import { RULES, BTN_LIST, FIELD_LIST } from '../constant/dialogFields.js';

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
        return this.updateRow?.isEdit ? '修改零星收费项' : `新建零星收费项`;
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
          // btnList: BTN_LIST,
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
                } else {
                  await this.handleSave({
                    params: {
                      ...this.form,
                    },
                  });
                }
                this.$emit('save');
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
<style lang="scss" scoped>
  .form-text {
    background-color: rgba(45, 115, 218, 0.1);
    color: #5d5f64;
    font-size: 12px;
    margin-right: 38px;
    height: 22px;
    line-height: 22px;
    padding: 0 10px;
  }
</style>
