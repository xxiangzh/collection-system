<template>
  <el-dialog
    :title="dialogTitle"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="390px"
    append-to-body
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="80px"
      @handleClick="handleClick"
    />
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')">确定</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { RULES, FIELD_LIST_ADJUST, FIELD_LIST_LIQUIDATED, FIELD_LIST_REFUND, BTN_LIST } from '../constant/fields.jsx';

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
          fieldList: [],
        },
      };
    },
    computed: {
      dialogTitle() {
        let title = '';
        switch (this.updateRow.type) {
          case 'adjust':
            title = '调整金额';
            break;
          case 'liquidated':
            title = '减免违约金';
            break;
          case 'refund':
            title = '预收退款';
            break;
          default:
            title = '预收退款';
            break;
        }
        return title;
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
        // oldAmount: this.updateRow.amount,
        // amount: -this.updateRow.amount,
        // oldAdjustDate: formatTime(this.updateRow.adjustDate, '{y}-{m}'),
        // adjustDate: formatTime(new Date(), '{y}-{m}'),
      };
      switch (this.updateRow.type) {
        case 'adjust':
          this.formData.fieldList = FIELD_LIST_ADJUST;
          break;
        case 'liquidated':
          this.formData.fieldList = FIELD_LIST_LIQUIDATED;
          break;
        case 'refund':
          this.formData.fieldList = FIELD_LIST_REFUND;
          break;
        default:
          this.formData.fieldList = FIELD_LIST_REFUND;
          break;
      }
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
