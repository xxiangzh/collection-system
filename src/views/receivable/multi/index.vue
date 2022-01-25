<template>
  <div class="receivable-basic">
    <search-form />
    <div class="table-content">
      <!-- <page-operation @behavior="handleEvent" /> -->
      <page-table @action="handleEvent" />
    </div>
    <dialog-table :dialogData="dialogTableData" />
    <!-- 违约金 -->
    <dialog-liquidated :dialogData="dialogLiquidatedData" />
    <!-- 预收余额 -->
    <!-- <dialog-advance :dialogData="dialogBalanceData" /> -->
    <!-- 未收合计 -->
    <dialog-receivable-detail :dialogData="dialogUncollectedData" />
    <!-- 打印预览 -->
    <!-- <dialog-print v-if="dialogPrintShow" v-model="dialogPrintShow" :update-row="uData"></dialog-print> -->
  </div>
</template>

<script>
  import pageTable from './component/Table.vue';
  // import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogTable from './component/DialogTable.vue';
  import DialogReceivableDetail from './component/DialogReceivableDetail.vue';
  import DialogLiquidated from './component/DialogLiquidated.vue';
  // import DialogAdvance from './component/DialogAdvance.vue';
  // import DialogPrint from './component/DialogPrint.vue';

  export default {
    components: {
      pageTable,
      // pageOperation,
      SearchForm,
      DialogTable,
      DialogReceivableDetail,
      DialogLiquidated,
      // DialogAdvance,
      // DialogPrint,
    },
    data() {
      const dialogOBJ = {};
      ['dialogTableData', 'dialogLiquidatedData', 'dialogBalanceData', 'dialogUncollectedData'].forEach((item) => {
        dialogOBJ[item] = {
          show: false,
          title: '',
          type: '',
          data: [],
        };
      });
      return {
        ...dialogOBJ,
        dialogPrintShow: false,
        uData: null,
      };
    },
    methods: {
      handleEvent(type, value) {
        switch (type) {
          case 'chargeAmount':
          case 'receiveAmount':
          case 'contractAmount':
          case 'pastOwingAmount':
          case 'currentMonthOwingAmount':
            this.dialogTableData = {
              type,
              show: true,
              data: value,
              title: value.title,
            };
            break;
          // 违约金
          case 'totalPenaltyAmount':
            this.dialogLiquidatedData = {
              type,
              show: true,
              data: value,
              title: '违约金总额',
            };
            break;
          // 预收余额
          case 'balance':
            this.dialogBalanceData = {
              type,
              show: true,
              data: value,
              title: '预收余额',
            };
            break;
          // 未收合计
          case 'uncollected':
            this.dialogUncollectedData = {
              type,
              show: true,
              data: value,
              title: '未收合计',
            };
            break;
          // case 'print':
          // case 'printBatch':
          //   this.dialogPrintShow = true;
          //   this.uData = { ...value, printType: type };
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
