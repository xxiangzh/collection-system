<template>
  <el-dialog
    :title="dialogTitle"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="450px"
    top="30px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="120px"
      @handleClick="handleClick"
    />
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { formatTime } from '@/utils/util.js';
  import { RULES, FIELD_LIST, BTN_LIST } from '../constant/fields.jsx';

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
        listTypeInfo: {},
        form: {
          no: '',
          receivableNo: '',
          projectName: '',
          projectId: '',
          receivableObjectNameNo: '',
          productName: '',
          receivableDate: '',
          ownerName: '',
          oldAdjustDate: '',
          adjustDate: '',
          oldAmount: '',
          amount: undefined,
        },
        formData: {
          ref: null,
          rules: RULES,
          btnList: BTN_LIST,
          fieldList: FIELD_LIST,
        },
      };
    },
    computed: {
      dialogTitle() {
        return '红冲调整';
      },
    },
    async created() {
      console.log(this.updateRow, 'this.updateRowthis.updateRow');
      this.form = {
        ...this.form,
        ...this.updateRow,
        oldAmount: this.updateRow.amount,
        amount: undefined,
        oldAdjustDate: formatTime(this.updateRow.adjustDate, '{y}-{m}'),
        adjustDate: '',
      };
    },
    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      ...mapActions('selects', ['getSelectData']),
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                await this.handleUpdate({
                  params: {
                    ...this.form,
                    receivableId: this.updateRow.id,
                  },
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
