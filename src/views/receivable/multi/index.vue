<template>
  <div class="receivable-basic">
    <search-form />
    <div class="table-content">
      <page-table @action="handleEvent" />
    </div>
    <!-- 预收余额 -->
    <dialog-advance-balance :dialogData="dialogAdvanceBalanceData" />
    <!-- 收预收款 -->
    <dialog-advance-pay
      v-if="dialogAdvancePayData.show"
      v-model="dialogAdvancePayData.show"
      :update-row="dialogAdvancePayData.data"
    />
    <!-- 合同应收详情 -->
    <dialog-detail :dialogData="dialogDetailData" />

    <!-- 汇总明细 -->
    <DialogReceivableDetail
      v-if="dialogReceivableShow"
      v-model="dialogReceivableShow"
      :update-row="uData"
    ></DialogReceivableDetail>
  </div>
</template>

<script>
  import pageTable from './component/Table.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogAdvanceBalance from './component/DialogAdvanceBalance.vue';
  import DialogDetail from './component/DialogDetail.vue';
  import DialogAdvancePay from './component/DialogAdvancePay.vue';
  import DialogReceivableDetail from './component/DialogReceivableDetail.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
      DialogAdvanceBalance,
      DialogDetail,
      DialogAdvancePay,
      DialogReceivableDetail,
    },
    data() {
      const dialogOBJ = {};
      ['dialogAdvanceBalanceData', 'dialogDetailData', 'dialogAdvancePayData'].forEach((item) => {
        dialogOBJ[item] = {
          show: false,
          title: '',
          type: '',
          data: [],
        };
      });
      return {
        ...dialogOBJ,
        dialogReceivableShow: false,
      };
    },
    methods: {
      handleEvent(type, value) {
        switch (type) {
          // 预收余额
          case 'advanceBalance':
            this.dialogAdvanceBalanceData = {
              type,
              show: true,
              data: value,
              title: '预收余额',
            };
            break;
          // 合同应收详情
          case 'detail':
            this.uData = { ...value, type: 'detail' };
            this.dialogReceivableShow = true;
            /* this.dialogDetailData = {
              type,
              show: true,
              data: value,
              title: '合同应收详情',
            }; */
            break;
          // 收预收款
          case 'advancePay':
            this.dialogAdvancePayData = {
              type,
              show: true,
              data: value,
              title: '收预收款',
            };
            break;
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
