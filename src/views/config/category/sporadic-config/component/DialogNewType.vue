<template>
  <el-dialog
    :title="title"
    lock-scroll
    class="normal-dialog form-dialog"
    :visible.sync="dialogVisible"
    width="445px"
    @close="handleClick('cancel')"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      label-width="125px"
    >
      <!-- class="form-col-2" -->
      <template v-slot:form-isInvoice>
        <el-radio
          v-for="(i, index) in listTypeInfo.orList"
          :key="index"
          v-model="formData.data.isInvoice"
          :label="i.value"
          @change="handleChange"
          >{{ i.label }}</el-radio
        >
      </template>
    </elm-form>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick>提 交</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { OR } from '@/enums/commonEnum';
  import { RULES, FIELD_NEW_TYPE } from '../constant/dialogFields.js';
  import { useDictionary } from '@/hooks/data/useDictsData';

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
          orList: OR,
          taxRateList: [],
          taxCodeList: [],
        },
        formData: {
          ref: 'form',
          rules: RULES,
          data: {
            code: '',
            description: '',
            name: '',
            id: null,
            isInvoice: false,
            taxCode: '',
            taxRate: '',
            smallTaxRate: '',
          },
          fieldList: FIELD_NEW_TYPE,
        },
      };
    },
    computed: {
      title() {
        return this.updateRow?.isEdit ? '修改收费类别' : '新建收费类别';
      },
    },
    async created() {
      const [taxRateList, taxCodeList] = await Promise.all([useDictionary('TAXPOINT'), useDictionary('TAXCODE')]);
      this.listTypeInfo.taxCodeList = Object.values(taxCodeList).map((i) => ({ ...i, label: `${i.label}(${i.value})` }));
      this.listTypeInfo = { ...this.listTypeInfo, taxRateList };
    },
    mounted() {
      this.formData.data = {
        ...this.formData.data,
        ...this.updateRow,
        taxRate: this.updateRow.taxRate && Number(this.updateRow.taxRate).toFixed(2),
        smallTaxRate: this.updateRow.smallTaxRate && Number(this.updateRow.smallTaxRate).toFixed(2),
      };
      if (!this.formData.data.isInvoice) {
        this.formData.data.taxRate = '';
        this.formData.data.smallTaxRate = '';
      }
      this.invoiceToggleStatus(this.formData.data.isInvoice);
    },
    watch: {},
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
          this.formData.data.taxCode = '';
          this.formData.data.taxRate = '';
          this.formData.data.smallTaxRate = '';
          this.formData.data.unit = '';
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
      /**
       * @handleEvent 处理表单change事件
       * @handleClick 处理表单点击事件
       */
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                // 修改
                if (this.updateRow?.isEdit) {
                  const { id, code, description, name, isInvoice, taxCode, taxRate, smallTaxRate } = this.formData.data;
                  await this.handleUpdate({
                    params: {
                      id,
                      code,
                      description,
                      name,
                      orderBuzCode: '03',
                      isInvoice,
                      taxCode,
                      taxRate,
                      smallTaxRate,
                    },
                  });
                } else {
                  await this.handleSave({
                    params: {
                      ...this.formData.data,
                      orderBuzCode: '03',
                    },
                    typeName: 'config-sporadic-config-category',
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
