<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @behavior="handleEvent" />
      <page-table @action="handleEvent" />
    </div>
    <!-- 预收余额 -->
    <dialog-advance-balance
      :updateRow="dialogAdvanceBalanceData.data"
      v-model="dialogAdvanceBalanceData.show"
      v-if="dialogAdvanceBalanceData.show"
    />
    <!-- 收预收款 -->
    <dialog-advance-pay
      v-if="dialogAdvancePayData.show"
      v-model="dialogAdvancePayData.show"
      :update-row="dialogAdvancePayData.data"
    />
    <!-- 合同应收详情 -->
    <DialogDetail :dialogData="dialogDetailData" />
    <!-- 通知单 -->
    <DialogPreview :dialogData="previewData" />
    <!-- 提前生成应收 -->
    <DialogBeforehandRec
      :dialogData="dialogBeforehandRecData"
      v-model="dialogBeforehandRecData.show"
      v-if="dialogBeforehandRecData.show"
    />
    <!-- 套打 -->
    <DialogPrint :dialogData="dialogPrintData" v-model="dialogPrintData.show" v-if="dialogPrintData.show" />
    <!-- 批量反冲 -->
    <DialogRecoil :dialogData="dialogRecoilData" v-model="dialogRecoilData.show" v-if="dialogRecoilData.show" />
    <DialogMergePrint v-if="dialogMergePrintShow" v-model="dialogMergePrintShow"></DialogMergePrint>
    <!-- 批量生成应收 -->
    <DialogBatch :dialogData="dialogBatchData" v-model="dialogBatchData.show" v-if="dialogBatchData.show" />
  </div>
</template>

<script>
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogAdvanceBalance from './component/DialogAdvanceBalance.vue';
  import DialogDetail from './component/DialogDetail.vue';
  import DialogAdvancePay from './component/DialogAdvancePay.vue';
  import DialogPreview from './component/DialogPreview.vue';
  import DialogBeforehandRec from './component/DialogBeforehandRec.vue';
  import DialogPrint from './component/DialogPrint.vue';
  import DialogRecoil from './component/DialogRecoil.vue';
  import DialogBatch from './component/DialogBatch.vue';
  import { useProject } from '@/hooks/event/useProject';

  export default {
    components: {
      pageTable,
      SearchForm,
      DialogAdvanceBalance,
      DialogDetail,
      DialogAdvancePay,
      DialogPreview,
      pageOperation,
      DialogBeforehandRec,
      DialogPrint,
      DialogRecoil,
      DialogBatch,
    },
    data() {
      const dialogOBJ = {};
      [
        'dialogAdvanceBalanceData',
        'dialogDetailData',
        'dialogAdvancePayData',
        'previewData',
        'dialogBeforehandRecData',
        'dialogPrintData',
        'dialogRecoilData',
        'dialogBatchData',
      ].forEach((item) => {
        dialogOBJ[item] = {
          show: false,
          title: '',
          type: '',
          data: [],
        };
      });
      return {
        ...dialogOBJ,
        dialogMergePrintShow: false,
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
          case 'multiDetail':
            this.dialogDetailData = {
              type,
              show: true,
              data: value,
              title: '合同应收详情',
            };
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
          case 'notice':
            this.previewData = {
              type,
              show: true,
              data: value,
            };
            break;
          // 批量反冲
          case 'batchRecoil':
            this.dialogRecoilData = {
              type,
              show: true,
              data: { ...useProject() },
              title: '批量反冲',
            };
            break;
          // 提前生成应收
          case 'beforehandRec':
            this.dialogBeforehandRecData = {
              type,
              show: true,
              data: { ...useProject() },
              title: '提前生成应收',
            };
            break;
          // 套打
          case 'batchPrint':
            this.dialogPrintData = {
              type,
              show: true,
              data: { ...useProject() },
              title: '批量打印当月通知单',
            };
            break;
          case 'mergePrint':
            this.dialogMergePrintShow = true;
            break;
          case 'handleRec':
            this.dialogBatchData = {
              type,
              show: true,
              data: { ...useProject() },
              title: '手动生成应收',
            };
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  ::v-deep .project {
    font-size: 16px;
    font-weight: bolder;
    color: #1b355a;
  }
  ::v-deep .amount {
    color: #1b355a;
    span {
      color: #f55023;
      font-weight: bolder;
    }
  }
  ::v-deep .normal-color {
    color: #606266;
  }
  ::v-deep .waring-color {
    color: #f55023;
  }
</style>
