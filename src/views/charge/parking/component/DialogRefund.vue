<template>
  <el-dialog
    title="退款"
    @close="handleCancel"
    lock-scroll
    class="normal-dialog page"
    :visible.sync="dialogVisible"
    width="735px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :list-type-info="listTypeInfoList"
      :rules="formData.rules"
      label-width="85px"
      inline
    >
    </elm-form>
    <span slot="footer">
      <el-button type="primary" @click="handleSave" v-preventReClick>退款</el-button>
      <el-button @click="handleCancel">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapState, mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData';
  import { FIELD_LIST_REFUND } from '../constant/fields.jsx';
  import { formatTime, deepClone } from '@/utils/util.js';
  import mixins from './mixins';
  import Api from '../service/index';

  export default {
    mixins: [mixins],
    props: {
      dialogData: {
        type: Object,
        default: null,
      },
    },
    computed: {
      ...mapState('user', ['userData']),
    },
    data() {
      return {
        dialogVisible: true,
        form: {
          refundType: '-',
          operatorTime: formatTime(new Date(), '{y}-{m}-{d}'),
          refundStatus: '未确认状态',
        },
        listTypeInfoList: {
          refundWayList: {},
        },
        formData: {
          fieldList: deepClone(FIELD_LIST_REFUND),
          rules: {
            refundAmount: [
              {
                validator: (rule, value, callback) => {
                  if (value <= 0) {
                    callback(`退款金额必须大于0`);
                  } else if (value > this.form.amount) {
                    callback(`退款金额不能超过实收金额`);
                  } else {
                    callback();
                  }
                },
                trigger: ['blur'],
              },
            ],
          },
        },
      };
    },
    async created() {
      Api.req(
        {
          // chargeBusinessType: this.dialogData.chargeBusinessType,
          projectId: this.dialogData.projectId,
        },
        'projectIsSharing'
      ).then(({ data }) => {
        if (data) {
          this.$findItem(this.formData.fieldList, 'refundAmount').el.disabled = true;
        }
      });
      this.form = {
        ...this.dialogData,
        ...this.form,
        ...{ operator: this.userData.userName, closeMonth: formatTime(this.dialogData.closeMonth, '{y}-{m}') },
        refundAmount: this.Big(this.dialogData.amount).minus(this.dialogData.refundAmount).toNumber(),
      };
      for (const key in this.form) {
        if (this.form[key] === null || this.form[key] === '') {
          this.form[key] = '-';
        }
      }
      this.listTypeInfoList.refundWayList = await useDictionary('RFDWY', ['DEDUCT'], { isAuth: true });
    },
    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      // 处理表单点击事件
      async handleSave() {
        this.formData.ref.validate(async (valid) => {
          if (valid) {
            const params = {
              refundAmount: this.form.refundAmount,
              chargeSerialNo: this.form.no,
              projectId: this.form.projectId,
              refundWay: this.form.refundWay,
            };
            await this.handleUpdate({
              params,
              text: '退款成功',
            });
            this.$emit('input', false);
          }
        });
      },
    },
  };
</script>

<style lang="scss" scoped>
  .normal-dialog::v-deep .el-dialog__body {
    padding: 25px 30px 7px 35px;
  }
  .normal-dialog ::v-deep.el-dialog__body .el-form .dialog-form-save-cancel {
    text-align: center;
    display: none !important;
  }
</style>
