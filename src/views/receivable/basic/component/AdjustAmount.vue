<template>
  <el-dialog
    :title="dialogTitle"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="590px"
    append-to-body
  >
    <elm-form
      v-if="this.updateRow.type !== 'adjust'"
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="80px"
      @handleClick="handleClick"
    />
    <el-form v-else :model="formModel" :rules="formRules" ref="formModel" class="formTwo_content" label-width="80px">
      <el-row>
        <el-form-item label="基本费" prop="productPendingAmount">
          <el-input
            v-model="formModel.productPendingAmount"
            disabled
            placeholder="请输入调整原因"
            style="width: 200px"
          ></el-input>
        </el-form-item>
      </el-row>
      <el-row :gutter="10">
        <el-col :span="10">
          <el-form-item label="调整方案" prop="adjustType">
            <el-select v-model="formModel.adjustType" placeholder="请选择方案" @change="changeAdjustType">
              <el-option label="按比例" value="0"></el-option>
              <el-option label="按金额" value="1"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="7">
          <el-form-item label-width="auto" prop="increase">
            <el-select
              v-model="formModel.increase"
              :disabled="!formModel.adjustType"
              @change="changeAdjustType"
              placeholder="请选择范围"
            >
              <el-option label="上调" value="true"></el-option>
              <el-option label="下调" value="false"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="7">
          <el-form-item v-if="`${formModel.adjustType}` === '0'" label-width="auto" prop="adjustRatio">
            <el-input
              :value="formModel.adjustRatioPercent"
              v-inputLimit="{ limit: 2, type: '+' }"
              @input="
                (val) => {
                  if (!(val > 1000000) || formModel.increase === 'false') {
                    $set(formModel, 'adjustRatio', formatDecimal(val / 100, 2, '+'));
                    $set(formModel, 'adjustRatioPercent', val);
                  }
                }
              "
              :disabled="!formModel.adjustType || !formModel.increase"
              class="formTwo_item_select"
            >
              <i slot="suffix">%</i>
            </el-input>
          </el-form-item>
          <el-form-item v-else label-width="auto" prop="adjustAmount">
            <el-input
              v-inputLimit="{ limit: 2, type: '+' }"
              :disabled="!formModel.adjustType || !formModel.increase"
              :value="formModel.adjustAmount"
              @input="
                (val) => {
                  if (!(val >= 1000000000) || formModel.increase === 'false') {
                    $set(formModel, 'adjustAmount', formatDecimal(val, 2, '+'));
                  }
                }
              "
            >
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-form-item label="调整原因" prop="description">
          <el-input v-model="formModel.description" placeholder="请输入调整原因"></el-input>
        </el-form-item>
      </el-row>
    </el-form>

    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')">确定</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { formatDecimal } from '@/utils/util';
  import {
    RULES,
    FIELD_LIST_ADJUST,
    FIELD_LIST_LIQUIDATED,
    FIELD_LIST_REFUND,
    BTN_LIST,
    FORM_MODEL_RULES,
  } from '../constant/fields.jsx';

  import { fetch } from '../service/interactors';

  export default {
    name: 'DialogFormAdjust',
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
        formRules: FORM_MODEL_RULES,
        formData: {
          ref: null,
          rules: RULES,
          btnList: BTN_LIST,
          fieldList: [],
        },
        formModel: {
          adjustType: '',
          increase: '',
          adjustAmount: undefined,
          adjustRatio: undefined,
          description: undefined,
          adjustRatioPercent: '',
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
      };
      switch (this.updateRow.type) {
        case 'adjust':
          this.formModel = {
            ...this.formModel,
            ...this.updateRow,
          };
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
      formatDecimal,
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      ...mapActions('selects', ['getSelectData']),
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            if (this.updateRow.type === 'adjust') {
              this.$refs.formModel.validate(async (valid) => {
                if (valid) {
                  await fetch(
                    {
                      adjustType: this.formModel.adjustType,
                      description: this.formModel.description,
                      increase: this.formModel.increase,
                      adjustRatio: this.formModel.adjustRatio,
                      adjustAmount: this.formModel.adjustAmount,
                      productId: this.formModel.productId,
                      relationOrderId: this.formModel.relationOrderId,
                    },
                    'adjustProductAmount'
                  );
                  this.$emit('afresh', 1);
                  console.log('调整成功:', this);
                  this.$message.success('调整成功');
                  this.$emit('input', false);
                }
              });
            } else {
              this.formData.ref.validate(async (valid) => {
                if (valid) {
                  // switch (this.updateRow.type) {
                  //   // 减免基本费
                  //   case 'adjust':
                  //     await fetch(
                  //       // {
                  //       //   amount: this.form.amount,
                  //       //   description: this.form.description,
                  //       //   productId: this.form.productId,
                  //       //   relationOrderId: this.form.relationOrderId,
                  //       // },
                  //       {
                  //         ...this.formModel,
                  //         relationOrderId: this.form.relationOrderId,
                  //       },
                  //       'adjustProductAmount'
                  //     );
                  //     this.$message.success('调整成功');
                  //     this.$emit('afresh');
                  //     break;
                  //   // 减免违约金
                  //   case 'liquidated':
                  await fetch(
                    {
                      deductionAmount: this.form.deductionAmount,
                      penalId: this.form.penalId,
                    },
                    'adjustLiquidated'
                  );
                  this.$message.success('减免违约金调整成功');
                  this.$emit('afresh');
                  //     break;
                  //   case 'refund':
                  //     break;
                  //   default:
                  //     break;
                  // }
                  this.$emit('input', false);
                }
              });
            }
            break;
          case 'cancel':
            switch (this.updateRow.type) {
              case 'adjust':
                this.$refs.formModel.resetFields();
                this.$emit('input', false);
                break;

              default:
                this.formData.ref.resetFields();
                this.$emit('input', false);
                break;
            }

            // this.formData.ref.resetFields();
            // this.$emit('input', false);
            break;
          default:
            break;
        }
      },
      changeAdjustType() {
        this.formModel.adjustRatio = undefined;
        this.formModel.adjustRatioPercent = '';
        this.formModel.adjustAmount = undefined;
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
