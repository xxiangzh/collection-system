<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog form-dialog"
    :visible.sync="dialogVisible"
    width="400px"
    append-to-body
  >
    <!-- <p class="table-header"
      ><span> {{ dialogData.data.chargeObjectName }} | {{ dialogData.data.customerName }} | 反核销金额：</span
      ><span class="money">{{ data.redHedgeOrderAmount }}</span></p
    >
    <elm-table border :columns="columns2" :data="data.orderLineViewList" :max-height="200" />
    <p class="table-header mt"
      >可冲减预收金额：<span class="money">{{ data.redHedgeAccountAmount }}</span></p
    >
    <elm-table border :columns="columns" :data="data.advanceAccountViewList" :max-height="200" />

    <p class="remark" v-if="dialogData.type === 'invalidPage'">
      <span class="is-required">作废原因</span>
      <el-input type="textarea" :rows="1" v-model="data.remark" placeholder="请说明作废原因" />
    </p> -->

    <el-form :model="data" ref="form" label-width="55px">
      <el-form-item label="备注" prop="remark" :rules="[{ required: true, message: '请输入备注' }]">
        <el-input type="textarea" v-model="data.remark" />
      </el-form-item>
    </el-form>

    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick> 确认 </el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  // import { COLUMNS_RED } from '../constant/columns';
  import { handleSave } from '../service/interactors';

  export default {
    name: '',
    props: ['dialogData'],
    data() {
      return {
        dialogVisible: true,
        // columns: [
        //   {
        //     label: '预收账户',
        //     prop: 'accountName',
        //     showOverflowTooltip: true,
        //   },
        //   {
        //     label: '预收金额',
        //     prop: 'balance',
        //     showOverflowTooltip: true,
        //   },
        //   {
        //     label: '冲减预收金额',
        //     prop: 'thisRedHedgeAccountAmount',
        //     showOverflowTooltip: true,
        //   },
        // ],
        // columns2: COLUMNS_RED,
        data: {},
      };
    },
    // async created() {
    //   const { data, type } = this.dialogData;
    //   this.data = await fetch({ serialNo: data.no }, type);
    // },
    methods: {
      ...mapActions('table', ['getTableData']),

      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            try {
              this.$refs.form.validate(async (valid) => {
                if (!valid) return;
                // if (this.dialogData.type === 'invalidPage' && !this.data.remark) return this.$message.error('作废原因不能为空');
                // const { serialNo, advanceCreatOrderMap, advanceSubtractBalanceMap, payOrderCreatOrderMap, remark } = this.data;
                await handleSave(
                  {
                    serialNo: this.dialogData.data.no,
                    // advanceCreatOrderMap,
                    // advanceSubtractBalanceMap,
                    // payOrderCreatOrderMap,
                    remark: this.data.remark,
                  },
                  this.dialogData.type === 'redHedgePage' ? 'redHedgeConfirm' : 'invalidConfirm',
                  {
                    approveCode: this.dialogData.type === 'redHedgePage' ? '' : 'INVALID_NORMAL_CHARGE',
                  }
                );
                // this.getTableData();
                this.$emit('action', 'search');
                this.$emit('input', false);
              });
            } catch (error) {
              console.log(error);
            }
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
<style scoped lang="scss">
  .table-header {
    color: $--color-text-primary;
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 15px;
    &.mt {
      margin-top: 15px;
    }
    .money {
      color: #2d73da;
    }
  }
  .remark {
    margin-top: 20px;
    display: flex;
    align-items: center;
    span {
      color: $--color-text-primary;
      width: 80px;
      &::before {
        content: '*';
        color: #f56c6c;
        margin-right: 4px;
      }
    }
  }
</style>
