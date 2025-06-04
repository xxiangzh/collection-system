<template>
  <div>
    <el-dialog
      title="缴费认领"
      @close="handleClick('cancel')"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogShow"
      width="90%"
      top="40px"
      v-loading="loading"
    >
      <elm-table
        border
        :columns="columns"
        :data="form.tableData"
        :highlight-current-row="false"
        :showPagination="false"
        :max-height="500"
        class="mb-15"
      />
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        label-width="100px"
        inline
        @handleEvent="handleEvent"
      />
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('save')" v-preventReClick>提交</el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { FIELD_LIST_PAYMENT_CLAIM } from '../constant/fields';
  import { COLUMNS_PAYMENT_CLAIM } from '../constant/columns';
  // import api from '../service/api';

  export default {
    name: 'DialogPaymentClaim',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        columns: COLUMNS_PAYMENT_CLAIM,

        form: {
          tableData: [],
        },
        formData: {
          ref: null,
          rules: {},
          fieldList: FIELD_LIST_PAYMENT_CLAIM,
        },
        loading: false,
        dialogShow: true,
        listTypeInfo: {},
      };
    },
    created() {
      this.init();
    },
    computed: {},
    watch: {},
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        // api.baseApi({ projectId: this.updateRow.projectId }, '').then(({ data }) => {
        //   this.form.tableData = data;
        // });
      },
      // eslint-disable-next-line no-unused-vars
      async handleEvent(evName, value) {
        switch (evName) {
          default:
            break;
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'cancel':
            this.$emit('input', false);
            break;
          case 'save':
            await Promise.all([this.formData.ref.validate()]);
            this.$confirm('确认认领？', '确认', {
              dangerouslyUseHTMLString: true,
              confirmButtonText: '确定',
              cancelButtonText: '返回',
              customClass: 'danger-msg small-btn',
            })
              .then(async () => {
                this.loading = true;
                try {
                  // const params = {};
                  // await api.baseApi(params, '');
                  this.$message.success('操作成功');
                  this.loading = false;
                  this.$emit('input', false);
                  this.$emit('refreshTable');
                } catch (error) {
                  this.loading = false;
                }
              })
              .catch(() => {});
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  .normal-dialog::v-deep {
    .elm-form {
      .wid_100 {
        width: 100%;
      }
      .el-form-item.one-line {
        width: 100%;
        height: 1px;
        margin-bottom: 0px !important;
      }
    }
  }
</style>
