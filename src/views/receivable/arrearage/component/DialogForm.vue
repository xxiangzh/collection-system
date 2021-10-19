<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="450px"
  >
    <div class="link-dialog">
      <div class="sub-descript">
        <svg-icon name="warning"></svg-icon>
        欠费房间 <span>{{ 1 }}</span> 间， 欠费金额<span> {{ 100 }}</span>
        元
      </div>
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
    </div>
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
          projectName: '',
          receivableObjectNameNo: '',
          chargeObjectNameNo: '',
          ownerName: '',
          productName: '',
          receivableDate: '',
          amount: undefined,
          oldAmount: '',
          newData: formatTime(new Date(), '{y}-{m}'),
          description: '',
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
        return '应收明细调整';
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
        oldAmount: this.updateRow.amount,
        amount: undefined,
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
