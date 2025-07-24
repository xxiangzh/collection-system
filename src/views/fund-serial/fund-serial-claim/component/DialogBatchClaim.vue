<template>
  <div>
    <el-dialog
      title="批量认领"
      @close="handleClick('cancel')"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogShow"
      width="520px"
      top="50px"
      v-loading="loading"
    >
      <div class="tip">
        本次认领流水
        <strong>{{ selectedRows.length }}</strong>
        笔，认领金额：
        <strong>{{ claimAmount }}</strong>
        元，是否确认认领？
      </div>
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        label-width="auto"
        @handleEvent="handleEvent"
      />
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('save')" :disabled="loading">提交</el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  import api from '../service/api';

  export default {
    name: 'DialogBatchClaim',
    props: {
      selectedRows: {
        type: Array,
        default: () => [],
      },
    },
    data() {
      return {
        dialogShow: true,
        loading: false,
        listTypeInfo: {},
        form: {},
        formData: {
          ref: null,
          rules: {},
          fieldList: [
            {
              label: '备注',
              value: 'remark',
              type: 'input',
              el: {
                clearable: true,
                type: 'textarea',
                rows: 4,
                maxlength: 300,
                showWordLimit: true,
                style: {
                  width: '80%',
                },
              },
            },
          ],
        },
      };
    },
    computed: {
      claimAmount() {
        return this.selectedRows.reduce((acc, curr) => acc.plus(curr.notClaimAmount || 0), this.Big(0)).toNumber();
      },
    },
    created() {},
    methods: {
      async handleEvent(evName) {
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
            this.loading = true;
            try {
              const params = {
                ...this.form,
                claimList: this.selectedRows.map((item) => {
                  const { claimAllocId, claimAmount, fundTranType, notClaimAmount } = item;
                  return {
                    claimAllocId,
                    claimAmount,
                    fundTranType,
                    notClaimAmount,
                  };
                }),
              };
              await api.baseApi(params, 'outClaimBatch');
              this.$message.success('操作成功');
              this.loading = false;
              this.$emit('input', false);
              this.$emit('refreshTable');
            } catch (error) {
              this.loading = false;
            }
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  .tip {
    margin-bottom: 20px;
    strong {
      color: #f56c6c;
      font-weight: 600;
    }
  }
</style>
