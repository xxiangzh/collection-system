<template>
  <el-dialog
    title="违约金减免"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="430px"
  >
    <div class="link-dialog">
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        :btnList="formData.btnList"
        @handleClick="handleClick"
        label-width="auto"
      />
    </div>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  // import { formatTime } from '@/utils/util.js';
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
        listTypeInfo: {
          // chargeObjectList: [],
        },
        form: {},
        formData: {
          ref: null,
          rules: RULES,
          fieldList: FIELD_LIST,
          btnList: BTN_LIST,
          data: {
            deductionAmount: undefined,
          },
        },
      };
    },
    computed: {},
    async created() {
      // this.formData.data.penalPeriod = `${formatTime(this.updateRow.startDate, '{y}-{m}-{d}')}~${formatTime(
      //   this.updateRow.endDate,
      //   '{y}-{m}-{d}'
      // )}`;
      this.formData.data = { ...this.formData.data, ...this.updateRow, deductionAmount: undefined };
    },
    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'cancel':
            this.formData.ref.resetFields();
            this.$emit('input', false);
            break;
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                await this.handleUpdate({
                  params: {
                    deductionAmount: this.formData.data.deductionAmount,
                    penalId: this.updateRow?.penalId,
                  },
                });
                this.$emit('input', false);
              }
            });
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style>
  .link-dialog {
    padding: 0px 30px 10px 30px;
  }
  .table-row-add {
    width: 100%;
    padding: 8px 0;
    background: rgba(45, 115, 218, 0.1);
    color: #2d73da;
    text-align: center;
    margin-top: 10px;
    cursor: pointer;
  }
</style>
