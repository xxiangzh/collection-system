<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="445px"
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
      label-width="125px"
      :disabled="disabled"
    >
      <template v-slot:form-isEnergy>
        <el-radio v-for="(i, index) in listTypeInfo.orList" :key="index" v-model="form.isEnergy" :label="i.value">{{
          i.label
        }}</el-radio>
      </template>
      <template v-slot:form-isInvoice>
        <el-radio
          v-for="(i, index) in listTypeInfo.orList"
          :key="index"
          v-model="form.isInvoice"
          :label="i.value"
          @change="handleChange"
          >{{ i.label }}</el-radio
        >
      </template>
    </elm-form>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { OR } from '@/enums/commonEnum';
  import { RULES, BTN_LIST, FIELD_LIST } from '../constant/parentFields.js';
  import { useDictionary } from '@/hooks/data/useDictsData';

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
          taxRateList: [],
          taxCodeList: [],
        },
        form: {
          isEnergy: false,
          name: '',
          orderBuzCode: '01',
          isInvoice: false,
          taxCode: '',
          taxRate: '',
          smallTaxRate: '',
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
      const [taxRateList, taxCodeList, feeCategoriesTypeList] = await Promise.all([
        useDictionary('TAXPOINT'),
        useDictionary('TAXCODE'),
        useDictionary('CHBZTP'),
      ]);
      this.listTypeInfo.taxCodeList = Object.values(taxCodeList).map((i) => ({ ...i, label: `${i.label}(${i.value})` }));
      this.listTypeInfo = { ...this.listTypeInfo, taxRateList, feeCategoriesTypeList };
    },
    mounted() {
      if (this.updateRow?.isEdit) {
        this.form = {
          ...this.updateRow,
          taxRate: this.updateRow.taxRate && Number(this.updateRow.taxRate).toFixed(2),
          smallTaxRate: this.updateRow.smallTaxRate && Number(this.updateRow.smallTaxRate).toFixed(2),
        };
        if (!this.form.isInvoice) {
          this.form.taxRate = '';
          this.form.smallTaxRate = '';
        }
      }
      this.invoiceToggleStatus(this.form.isInvoice);
    },
    methods: {
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      // 切换是否开具发票
      handleChange(val) {
        if (!val) {
          this.form.taxCode = '';
          this.form.taxRate = '';
          this.form.smallTaxRate = '';
          this.form.unit = '';
        }
        this.invoiceToggleStatus(val);
      },
      async invoiceToggleStatus(val) {
        const arr = ['taxCode', 'taxRate', 'smallTaxRate'];
        this.formData.fieldList.forEach((i) => {
          if (arr.includes(i.value)) {
            i.el.disabled = !val;
            i.required = val;
          }
        });
        this.$nextTick(() => {
          this.formData.ref.clearValidate();
        });
      },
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
                    params: this.form,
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
