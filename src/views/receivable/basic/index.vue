<template>
  <div class="receivable-basic">
    <search-form :searchFormData.sync="searchFormData" />
    <div class="table-content">
      <page-operation @behavior="handleTable" />
      <page-table @action="handleTable" />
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
    <!-- 生成应收 -->
    <dialog-gen-rec v-if="dialogGenRecShow" v-model="dialogGenRecShow" :update-row="uData" />
    <!-- 批量反冲与批量生成应收 -->
    <dialog-batch v-if="dialogBatchShow" v-model="dialogBatchShow" :update-row="uData" />
    <!-- 通知单 -->
    <dialog-preview v-if="previewData.show" v-model="previewData.show" :dialogData="previewData"></dialog-preview>
    <!-- 打印预览 -->
    <!-- <dialog-print v-if="dialogPrintShow" v-model="dialogPrintShow" :update-row="uData"></dialog-print> -->
    <!-- 推送弹窗 -->
    <!-- <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form> -->
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { formatTime } from '@/utils/util';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogReceivableDetail from './component/DialogReceivableDetail.vue';
  import AdvanceConfig from './component/AdvanceConfig.vue';
  import DialogLiquidated from './component/DialogLiquidated.vue';
  import DialogAdvance from './component/DialogAdvance.vue';
  import DialogGenRec from './component/DialogGenRec.vue';
  import DialogBatch from './component/DialogBatch.vue';
  import DialogPreview from './component/DialogPreview.vue';
  import { fetch } from './service/interactors.js';

  // import DialogForm from './component/DialogForm.vue';
  // import DialogPrint from './component/DialogPrint.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
      DialogReceivableDetail,
      AdvanceConfig,
      DialogLiquidated,
      DialogAdvance,
      DialogGenRec,
      DialogBatch,
      DialogPreview,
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
        dialogGenRecShow: false,
        dialogBatchShow: false,
        uData: null,
        searchFormData: {},
        previewData: {
          show: false,
        },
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
        console.log(action, row);
        switch (action) {
          // 应收
          case 'receivable-total':
          case 'receipts-total':
          case 'uncollected':
          case 'arrearage-current':
          case 'arrearage-previous':
            this.uData = { ...row, type: action };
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
          // 通知单
          case 'notice':
            this.previewData = {
              show: true,
              data: {
                no: row?.paymentNoticeNo,
                type: 'PAYMENT_NOTICE',
              },
            };
            break;
          // 预收余额
          case 'advance-balance':
            this.uData = { ...row };
            this.dialogAdvanceShow = true;
            break;
          case 'recoil': // 反冲
            const tips =
              '执行反冲后，此账单将作废，实收金额将冻结，并在新账单生成后转入并结算；为避免应收遗漏，请在反冲后立即重新生成应收，确认此操作吗？';
            this.$confirm(tips, '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              customClass: 'danger-msg',
              center: true,
              roundButton: true,
              beforeClose: async (act, instance, done) => {
                try {
                  if (act === 'confirm') {
                    instance.confirmButtonLoading = true;
                    await fetch(
                      {
                        businessCode: 100101,
                        chargeObjectList: [
                          {
                            chargeObjectId: row.chargeObjectId,
                            chargeObjectType: row.chargeObjectType,
                          },
                        ],
                        projectId: useProject().projectId,
                        receivableMonth: formatTime(new Date(new Date().getFullYear(), new Date().getMonth(), 1), '{y}-{m}-{d}'),
                      },
                      'recoil',
                      {
                        timeout: 60 * 1000,
                        retry: 0,
                      }
                    );
                    this.getTableData();
                    this.uData = {
                      ...row,
                      dialogAction: action,
                      receivableMonth: formatTime(new Date(new Date().getFullYear(), new Date().getMonth(), 1), '{y}-{m}-{d}'),
                      projectId: useProject().projectId,
                    };
                    this.dialogGenRecShow = true;
                    done();
                    instance.confirmButtonLoading = false;
                  } else {
                    done();
                    instance.confirmButtonLoading = false;
                  }
                } catch (error) {
                  console.log(error);
                  instance.confirmButtonLoading = false;
                }
              },
            });
            break;
          case 'generate-receivables': // 生成应收
            this.uData = { ...row, dialogAction: action, projectId: useProject().projectId };
            this.dialogGenRecShow = true;
            break;
          case 'batchRecoil': // 批量反冲
          case 'batchGenRec': // 批量生成应收
            this.uData = { ...row, dialogAction: action, searchFormData: this.searchFormData };
            this.dialogBatchShow = true;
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
    // .success-color {
    //   color: rgb(38, 189, 183);
    // }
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
