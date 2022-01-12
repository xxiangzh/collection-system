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
  import { adjustReceivable, adjustLiquidated } from '../service/interactors';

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
          amount: undefined, // 减免金额
          description: '',
          deductionAmount: undefined, // 减免违约金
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
                switch (this.updateRow.type) {
                  // 减免基本费
                  case 'adjust':
                    await adjustReceivable({
                      amount: this.form.amount,
                      description: this.form.description,
                      projectId: this.form.projectId,
                      receivableId: this.form.id,
                    });
                    this.$emit('afresh');
                    break;
                  // 减免违约金
                  case 'liquidated':
                    await adjustLiquidated({
                      deductionAmount: this.form.deductionAmount,
                      receivableId: this.form.id,
                    });
                    this.$emit('afresh');
                    break;
                  case 'refund':
                    break;
                  default:
                    break;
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

<style lang="scss" scoped>
  ::v-deep .el-input.is-disabled .el-input__inner {
    // background-color: #fff;
    // border-color: #fff;
    color: #1b355a;
  }
</style>
