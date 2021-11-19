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
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      label-width="120px"
    >
      <!-- @handleClick="handleClick" -->
      <!-- :btnList="formData.btnList" -->
      <template v-slot:form-isDeduct>
        <el-radio v-for="(i, index) in listTypeInfo.orList" :key="index" v-model="formData.data.isDeduct" :label="i.value">{{
          i.label
        }}</el-radio>
      </template>
      <template v-slot:form-isTemp>
        <el-radio v-for="(i, index) in listTypeInfo.orList" :key="index" v-model="formData.data.isTemp" :label="i.value">{{
          i.label
        }}</el-radio>
      </template>
      <template v-slot:form-isMobile>
        <el-radio v-for="(i, index) in listTypeInfo.orList" :key="index" v-model="formData.data.isMobile" :label="i.value">{{
          i.label
        }}</el-radio>
      </template>
      <template v-slot:form-isEnabled>
        <el-radio v-for="(i, index) in listTypeInfo.orList" :key="index" v-model="formData.data.isEnabled" :label="i.value">{{
          i.label
        }}</el-radio>
        <div v-if="updateRow && updateRow.isEdit" class="form-text">如选否，零星收费类别选取不到该项目</div>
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
  import { RULES, FIELD_LIST } from '../constant/dialogFields.js';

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
          // feesRulesList: [],
          orList: OR,
          // feeCategoriesTypeList: [],
        },
        formData: {
          ref: null,
          rules: RULES,
          data: {
            categoryId: '',
            categoryName: '',
            code: '',
            description: '',
            id: '',
            precision: '',
            isMobile: false,
            isDeduct: false,
            isEnabled: false,
            isTemp: false,
            name: '',
          },
          // btnList: BTN_LIST,
          fieldList: FIELD_LIST,
        },
      };
    },
    created() {},
    async mounted() {
      if (this.updateRow?.isEdit) {
        this.formData.data = {
          ...this.formData.data,
          ...this.updateRow,
        };
      } else {
        this.formData.data = {
          ...this.formData.data,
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
                      ...this.formData.data,
                      // id: this.updateRow.id,
                    },
                  });
                } else {
                  await this.handleSave({
                    params: {
                      ...this.formData.data,
                    },
                  });
                }
                // this.$emit('save');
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
