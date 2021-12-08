<template>
  <el-dialog
    title="违约金减免"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="412px"
  >
    <div class="link-dialog">
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        :btnList="formData.btnList"
        label-width="100px"
        @handleClick="handleClick"
        @handleEvent="handleEvent"
      />
    </div>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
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
        },
      };
    },
    computed: {},
    async created() {
      this.form = { ...this.form, ...this.updateRow };
    },
    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      handleEvent(event, value) {
        console.log(event, 'event');
        console.log(value, 'value');
      },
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
                    deductionAmount: this.form.deductionAmount,
                    ids: [this.form.id],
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
