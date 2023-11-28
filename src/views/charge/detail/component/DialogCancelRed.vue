<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="400px"
    append-to-body
  >
    <!-- <p class="table-header"
      ><span> {{ dialogData.data.chargeObjectName }} | {{ dialogData.data.customerName }} | 可核销金额：</span
      ><span class="money">{{ data.redHedgeOrderAmount }}</span></p
    >
    <elm-table border :columns="columns" :data="data.orderLineRedHedgeList" :max-height="200" />
    <p class="table-header mt"
      >取消红冲增加预收金额：<span class="money">{{ data.redHedgeAccountAmount }}</span></p
    >
    <elm-table border :columns="columns2" :data="data.advanceAccountList" :max-height="200" /> -->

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
  // import { COLUMNS_CANCEL } from '../constant/columns';
  import { handleSave } from '../service/interactors';

  export default {
    name: '',
    props: ['dialogData'],
    data() {
      return {
        dialogVisible: true,
        // columns: COLUMNS_CANCEL,
        // columns2: [
        //   {
        //     label: '预收账户',
        //     prop: 'accountName',
        //     showOverflowTooltip: true,
        //   },
        //   {
        //     label: '预收余额',
        //     prop: 'balance',
        //     showOverflowTooltip: true,
        //   },
        //   {
        //     label: '取消红冲增加金额',
        //     prop: 'productRedHedgeAmount',
        //     showOverflowTooltip: true,
        //     render: (h, { row, column }) => {
        //       return (
        //         <div>
        //           <el-input-number
        //             value={row[column.property]}
        //             placeholder="请输入金额"
        //             min={0}
        //             precision={2}
        //             controls={false}
        //             disabled={!row[column.property] && row.disabled}
        //             onInput={(val) => this.calculateAmount(row, column, val)}
        //           />
        //         </div>
        //       );
        //     },
        //   },
        // ],
        data: {},
        // total: 0,
      };
    },
    // async created() {
    //   this.data = (await fetch({ serialNo: this.dialogData.data.no }, 'cancelRedHedgePage')) || [];
    // },
    methods: {
      ...mapActions('table', ['getTableData']),
      // calculateAmount(row, column, val) {
      //   this.total = 0;
      //   const { advanceAccountList, redHedgeAccountAmount } = this.data;
      //   advanceAccountList.forEach((item) => {
      //     if (item.productRedHedgeAmount) {
      //       this.total = this.Big(this.total).plus(item.productRedHedgeAmount).toNumber();
      //     }
      //   });
      //   const diff = this.Big(redHedgeAccountAmount).minus(this.total).toNumber();
      //   if (diff > 0) {
      //     this.data.advanceAccountList = advanceAccountList.map((item) => {
      //       item.disabled = false;
      //       return item;
      //     });
      //     this.$set(row, column.property, val);
      //   } else {
      //     this.data.advanceAccountList = advanceAccountList.map((item) => {
      //       item.disabled = true;
      //       return item;
      //     });
      //     this.$set(row, column.property, val ? this.Big(diff).plus(val).toNumber() : val);
      //     this.total = Number(redHedgeAccountAmount);
      //   }
      // },
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            try {
              this.$refs.form.validate(async (valid) => {
                if (!valid) return;
                await handleSave(
                  {
                    serialNo: this.dialogData.data.no,
                    remark: this.data.remark,
                  },
                  'cancelRedHedgeConfirm'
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
</style>
