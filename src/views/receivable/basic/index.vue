<template>
  <div class="receivable-basic">
    <search-form ref="search" />
    <div class="table-content" v-loading="$store.state.common.isLoading">
      <page-operation @behavior="handleTable" />
      <page-table ref="table" @action="handleTable" />
    </div>
    <!-- 汇总明细 -->
    <DialogDetail :dialogData="dialogDetailData" />
    <!-- 预收收款配置 -->
    <advance-config v-if="advanceConfigShow" v-model="advanceConfigShow" :update-row="uData"></advance-config>
    <!-- 预收余额 -->
    <dialog-advance v-if="dialogAdvanceShow" v-model="dialogAdvanceShow" :update-row="uData"></dialog-advance>
    <!-- 生成应收 -->
    <dialog-gen-rec v-if="dialogGenRecShow" v-model="dialogGenRecShow" :update-row="uData" />
    <!-- 批量生成应收 -->
    <DialogBatchRec v-if="dialogBatchRecData.show" v-model="dialogBatchRecData.show" :dialogData="dialogBatchRecData" />
    <!-- 批量打印当月通知单 -->
    <dialog-batch v-if="dialogBatchShow" v-model="dialogBatchShow" :update-row="uData" />
    <!-- 批量反冲 -->
    <dialog-recoil v-if="dialogBatchData.show" v-model="dialogBatchData.show" :dialogData="dialogBatchData" />
    <!-- 通知单 -->
    <dialog-preview v-if="previewData.show" v-model="previewData.show" :dialogData="previewData.data"></dialog-preview>
    <!-- 推送弹窗 -->
    <!-- <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form> -->
    <!-- 补生成应收 -->
    <DialogReplenishRec v-if="dialogReplenishRecShow" v-model="dialogReplenishRecShow" :update-row="uData" />
    <!-- 提前生成应收 -->
    <DialogBeforehandRec v-if="dialogBeforehandRecShow" v-model="dialogBeforehandRecShow" :update-row="uData" />
    <DialogMergePrint v-if="dialogMergePrintShow" v-model="dialogMergePrintShow"></DialogMergePrint>
    <!-- 收款记录 -->
    <DialogRecRecord v-if="dialogRecRecord.show" v-model="dialogRecRecord.show" :dialogData="dialogRecRecord" />
    <DialogBillNew v-if="dialogBillNewShow" v-model="dialogBillNewShow" :update-row="uData" />
    <DialogAdjust v-if="dialogAdjustShow" v-model="dialogAdjustShow" :update-row="uData" />
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import AdvanceConfig from './component/AdvanceConfig.vue';
  import DialogAdvance from './component/DialogAdvance.vue';
  import DialogGenRec from './component/DialogGenRec.vue';
  import DialogBatch from './component/DialogBatch.vue';
  import DialogRecoil from './component/DialogRecoil.vue';
  import DialogPreview from './component/DialogPreview.vue';
  import DialogDetail from './component/DialogDetail.vue';
  import DialogReplenishRec from './component/DialogReplenishRec.vue';
  import DialogBeforehandRec from './component/DialogBeforehandRec.vue';
  import DialogRecRecord from './component/DialogRecRecord.vue';
  import DialogBillNew from './component/DialogBillNew/index.vue';
  import DialogBatchRec from './component/DialogBatchRec.vue';
  import DialogAdjust from './component/DialogAdjust.vue';

  // import DialogForm from './component/DialogForm.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
      DialogDetail,
      AdvanceConfig,
      DialogAdvance,
      DialogGenRec,
      DialogBatch,
      DialogRecoil,
      DialogPreview,
      DialogReplenishRec,
      DialogBeforehandRec,
      // DialogForm,
      DialogRecRecord,
      pageOperation,
      DialogBillNew,
      DialogBatchRec,
      DialogAdjust,
    },
    data() {
      const dialogOBJ = {};
      ['previewData', 'dialogDetailData', 'dialogBatchData', 'dialogRecRecord', 'dialogBatchRecData'].forEach((item) => {
        dialogOBJ[item] = {
          show: false,
          title: '',
          type: '',
          data: {},
        };
      });
      return {
        ...dialogOBJ,
        dialogShow: false,
        dialogArrearageShow: false,
        dialogAdvanceShow: false,
        advanceConfigShow: false,
        dialogGenRecShow: false,
        dialogBatchShow: false,
        dialogReplenishRecShow: false,
        dialogBeforehandRecShow: false,
        dialogMergePrintShow: false,
        dialogBillNewShow: false,
        dialogAdjustShow: false,
        uData: null,
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      /**
       * @create 新增
       * @edit 修改
       * @delete 删除
       * @notice 通知单
       */
      handleTable(action, row) {
        switch (action) {
          // 应收
          case 'basicDetail':
            this.dialogDetailData = {
              type: action,
              show: true,
              data: {
                ...useProject(),
                ...row,
              },
              title: '常规应收详情',
            };
            break;
          // 预收配置
          case 'advance':
            this.uData = { ...row };
            this.advanceConfigShow = true;
            break;
          // 通知单
          case 'notice':
            this.previewData = {
              show: true,
              data: row,
            };
            break;
          // 预收余额
          case 'advance-balance':
            this.uData = { ...row };
            this.dialogAdvanceShow = true;
            break;
          case 'generate-receivables': // 生成应收
            this.uData = { ...row, dialogAction: action, projectId: useProject().projectId };
            this.dialogGenRecShow = true;
            break;
          case 'batchPrint':
          case 'handleRec':
            this.uData = { ...row, dialogAction: action, searchFormData: this.$refs.search.formData.data };
            this.dialogBatchShow = true;
            break;
          case 'replenish':
            this.uData = { ...row, ...useProject() };
            this.dialogReplenishRecShow = true;
            break;
          case 'beforehandRec': // 提前生成应收
            this.uData = { ...row, searchFormData: this.$refs.search.formData.data };
            this.dialogBeforehandRecShow = true;
            break;
          case 'batchRecoil': // 批量反冲
            this.dialogBatchData = {
              ...this.dialogBatchData,
              data: {
                ...useProject(),
              },
              show: true,
              title: '批量反冲',
              tooltip: '系统仅支持对当月未收款的应收数据进行反冲',
            };
            break;
          case 'batchGenRec': // 批量生成应收
            this.dialogBatchRecData = {
              ...this.dialogBatchRecData,
              data: {
                ...useProject(),
              },
              show: true,
              title: '批量生成应收',
            };
            break;
          // case 'SMSPush':
          // case 'WXPush':
          // case 'SMSPushBatch':
          // case 'WXPushBatch':
          //   this.uData = { ...row, pushType: action };
          //   this.dialogShow = true;
          //   break;
          case 'mergePrint':
            this.dialogMergePrintShow = true;
            break;
          case 'chargeRecord':
          case 'recRecord':
          case 'falsifyRecord':
          case 'adjustRecord':
            const _RECORD_OBJ = {
              chargeRecord: {
                title: '收款记录',
                typeName: 'charge-detail',
              },
              recRecord: {
                title: '应收明细',
                typeName: 'receivable-detail',
              },
              falsifyRecord: {
                title: '违约金明细',
                typeName: 'falsify-detail',
              },
              adjustRecord: {
                title: '调整明细',
                typeName: 'receivable-adjust',
              },
            };
            this.dialogRecRecord = {
              ...this.dialogRecRecord,
              data: { ...useProject(), ...row },
              show: true,
              ..._RECORD_OBJ[action],
            };
            break;
          case 'billNew':
            const currentRow = this.$refs.table?.currentRow;
            if (!currentRow) {
              return this.$message.warning('请选中数据');
            }
            this.uData = { ...useProject(), ...currentRow };
            this.dialogBillNewShow = true;
            break;
          case 'basicAdjust':
            this.uData = { ...useProject(), ...row, feeType: 1 };
            this.dialogAdjustShow = true;
            break;
          case 'penalAdjust':
            this.uData = { ...useProject(), ...row, feeType: 2 };
            this.dialogAdjustShow = true;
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
      color: $--color-text-primary;
    }
    .primary-color {
      color: #2d73da;
    }
    .waring-color {
      color: #f55023;
    }
    // .success-color {
    //   color: rgb(38, 189, 183);
    // }
    .amount {
      color: $--color-text-primary;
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
