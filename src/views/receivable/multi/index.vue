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
  import Api from './service/api';
  import { formatTime } from '@/utils/util';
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
          case 'recoil':
            const tips =
              '执行反冲后，本期应收账单将作废，实收金额将冻结，并在新账单生成后转入并结算；为避免应收遗漏，请在反冲后立即调整合同预结算账单并提交，以生成新的应收，确认此操作吗？';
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
                    await Api.baseApi(
                      {
                        businessCode: 100201,
                        contractNoList: [value.contractNo],
                        projectId: value.projectId,
                        receivableMonth: formatTime(new Date(new Date().getFullYear(), new Date().getMonth(), 1), '{y}-{m}-{d}'),
                      },
                      'recoil',
                      {
                        timeout: 60 * 1000,
                        retry: 0,
                      }
                    );
                    this.$message.success('反冲成功');
                    this.$router.push({
                      path: `/contract/${value.contractType.toLocaleLowerCase()}/detail/detail/${value.contractId}`,
                    });
                    instance.confirmButtonLoading = false;
                  }
                  done();
                } catch (error) {
                  console.log(error);
                  instance.confirmButtonLoading = false;
                }
              },
            });
            break;
          // 批量反冲
          case 'batchRecoil':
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
              data: value,
              title: '套打',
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
