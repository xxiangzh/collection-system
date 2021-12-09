<template>
  <div class="receivable-basic">
    <search-form />
    <div class="table-content">
      <page-operation @behavior="handleTable" />
      <page-table @action="handleTable" @cell-click="handleCellClick" />
    </div>
    <!-- 汇总明细 -->
    <dialog-receivable-detail
      v-if="dialogReceivableShow"
      v-model="dialogReceivableShow"
      :update-row="uData"
    ></dialog-receivable-detail>
    <!-- 预收收款配置 -->
    <advance-config v-if="advanceConfigShow" v-model="advanceConfigShow" :update-row="uData"></advance-config>
    <!-- 预收余额 -->
    <dialog-advance v-if="dialogAdvanceShow" v-model="dialogAdvanceShow" :update-row="uData"></dialog-advance>
    <!-- 违约金 -->
    <dialog-liquidated v-if="dialogLiquidatedShow" v-model="dialogLiquidatedShow" :update-row="uData"></dialog-liquidated>
    <!-- 欠费明细 -->
    <dialog-arrearage v-if="dialogArrearageShow" v-model="dialogArrearageShow" :update-row="uData"></dialog-arrearage>
    <!-- 打印预览 -->
    <!-- <dialog-print v-if="dialogPrintShow" v-model="dialogPrintShow" :update-row="uData"></dialog-print> -->
    <!-- 推送弹窗 -->
    <!-- <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form> -->
  </div>
</template>

<script>
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogReceivableDetail from './component/DialogReceivableDetail.vue';
  import AdvanceConfig from './component/AdvanceConfig.vue';
  import DialogArrearage from './component/DialogArrearage.vue';
  import DialogLiquidated from './component/DialogLiquidated.vue';
  import DialogAdvance from './component/DialogAdvance.vue';
  // import DialogForm from './component/DialogForm.vue';
  // import DialogPrint from './component/DialogPrint.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
      DialogReceivableDetail,
      AdvanceConfig,
      DialogArrearage,
      DialogLiquidated,
      DialogAdvance,
      // DialogForm,
      // DialogPrint,
      pageOperation,
    },
    data() {
      return {
        dialogShow: false,
        dialogArrearageShow: false,
        dialogPrintShow: false,
        dialogAdvanceShow: false,
        dialogLiquidatedShow: false,
        dialogReceivableShow: false,
        advanceConfigShow: false,
        uData: null,
      };
    },
    methods: {
      handleCellClick(row, column) {
        console.log(row, column);
        switch (column.property) {
          case 'name':
            this.uData = { ...row };
            this.dialogReceivableShow = true;
            break;
          default:
            break;
        }
      },
      /**
       * @create 新增
       * @edit 修改
       * @delete 删除
       */
      handleTable(action, row) {
        console.log(action, row);
        switch (action) {
          // 欠费明细
          case 'detail':
            this.uData = { ...row };
            this.dialogArrearageShow = true;
            break;
          // 应收
          case 'receivable-total':
            console.log('receivable-total');
            this.uData = { ...row, type: 'receivable' };
            this.dialogReceivableShow = true;
            break;
          // 已收
          case 'receipts-total':
            console.log('receipts-total');
            this.uData = { ...row, type: 'receipts' };
            this.dialogReceivableShow = true;
            break;
          // 未收
          case 'uncollected':
          case 'arrearage-current':
          case 'arrearage-previous':
            this.uData = { ...row, type: 'uncollected' };
            this.dialogReceivableShow = true;
            break;
          // 预收配置
          case 'advance':
            this.uData = { ...row };
            this.advanceConfigShow = true;
            break;
          // 违约金
          case 'liquidated':
            this.uData = { ...row };
            this.dialogLiquidatedShow = true;
            break;
          // 预收余额
          case 'advance-balance':
            this.uData = { ...row };
            console.log(this.uData, 'this.uData');
            this.dialogAdvanceShow = true;
            break;
          // case 'SMSPush':
          // case 'WXPush':
          // case 'SMSPushBatch':
          // case 'WXPushBatch':
          //   this.uData = { ...row, pushType: action };
          //   this.dialogShow = true;
          //   break;
          // case 'print':
          // case 'printBatch':
          //   this.dialogPrintShow = true;
          //   this.uData = { ...row, printType: action };
          //   console.log('批量打印');
          //   break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss">
  .receivable-basic {
    .project {
      font-size: 16px;
      font-weight: bolder;
      color: #1b355a;
    }
    .primary-color {
      color: #2d73da;
    }
    .waring-color {
      color: #f55023;
      cursor: pointer;
    }
    .amount {
      color: #1b355a;
      span {
        color: #f55023;
        font-weight: bolder;
      }
    }
    .liquidated {
      font-size: 12px;
      color: #5d5f64;
    }
  }
</style>
