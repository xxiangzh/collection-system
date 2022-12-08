<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="700px"
  >
    <p class="table-header"
      ><span> {{ dialogData.data.chargeObjectName }} | {{ dialogData.data.customerName }} | 冲减预收金额：</span
      ><span class="money">{{ data.redHedgeAccountAmount }}</span></p
    >
    <elm-table
      border
      :columns="columns"
      :data="data.advanceAccountList"
      :max-height="200"
      @selection-change="handleSelectionChange"
    />
    <p class="table-header mt"
      >可反核销金额：<span class="money">{{ data.redHedgeOrderAmount }}</span></p
    >
    <elm-table border :columns="columns2" :data="data.orderLineList" :max-height="200" />

    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick> 确认 </el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { COLUMNS_CANCEL } from '../constant/columns';
  import { fetch, handleSave } from '../service/interactors';

  export default {
    name: '',
    props: ['dialogData'],
    data() {
      return {
        dialogVisible: true,
        columns: [
          {
            type: 'selection',
            width: 50,
          },
          {
            label: '预收账户',
            prop: 'accountName',
            showOverflowTooltip: true,
          },
          {
            label: '预收金额',
            prop: 'balance',
            showOverflowTooltip: true,
          },
          {
            label: '冲减预收金额',
            prop: 'productRedHedgeAmount',
            showOverflowTooltip: true,
          },
        ],
        columns2: COLUMNS_CANCEL,
        data: {},
        selectAdvanceList: [],
      };
    },
    async created() {
      const { data, type } = this.dialogData;
      this.data = await fetch({ serialNo: data.no }, type);
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      handleSelectionChange(selection) {
        let restAmount = this.data.redHedgeAccountAmount;
        this.data.advanceAccountList.forEach((item) => {
          item.productRedHedgeAmount = '';
        });
        for (const el of selection) {
          if (restAmount <= 0) {
            break;
          }
          for (const elm of this.data.advanceAccountList) {
            if (elm.productId === el.productId) {
              elm.productRedHedgeAmount = restAmount - elm.balance >= 0 ? elm.balance : restAmount;
              restAmount = this.Big(restAmount).minus(elm.balance).toNumber();
              break;
            }
          }
        }
      },

      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            const advanceAccountList = [];
            let total = 0;
            this.data.advanceAccountList.forEach((item) => {
              if (item.productRedHedgeAmount && item.productRedHedgeAmount > 0) {
                advanceAccountList.push({ productId: item.productId, productRedHedgeAmount: item.productRedHedgeAmount });
                total = this.Big(total).plus(item.productRedHedgeAmount).toNumber();
              }
            });
            if (total !== Number(this.data.redHedgeAccountAmount)) {
              this.$message.warning('总勾选金额不等于总冲减预收金额');
              return;
            }
            await handleSave(
              {
                ...this.data,
                advanceAccountList,
              },
              this.dialogData.type === 'redHedgePage' ? 'redHedgeConfirm' : 'invalidConfirm'
            );
            this.getTableData();
            this.$emit('input', false);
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
    color: #1b355a;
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
