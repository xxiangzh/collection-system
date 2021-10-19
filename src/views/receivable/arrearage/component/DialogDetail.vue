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
      <elm-table
        border
        :columns="columns"
        :data="tableData"
        :highlight-current-row="false"
        :showPagination="false"
        max-height="550"
      />
    </div>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { formatTime } from '@/utils/util.js';
  import { DETAIL_COLUMNS } from '../constant/columns';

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
          rules: [],
          btnList: [],
          fieldList: [],
        },
        columns: [...DETAIL_COLUMNS],
        tableData: [],
      };
    },
    computed: {
      dialogTitle() {
        return '欠费明细';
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
