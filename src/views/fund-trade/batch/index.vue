<template>
  <div>
    <search-form ref="searchRef" />
    <div class="table-content">
      <page-operation @action="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-detail v-if="dialogDetailShow" v-model="dialogDetailShow" :update-row="uData"></dialog-detail>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogDetail from './component/DialogDetail.vue';
  import Api from './service/api';

  export default {
    components: {
      pageTable,
      SearchForm,
      pageOperation,
      DialogDetail,
    },
    data() {
      return {
        dialogDetailShow: false,
        uData: null,
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      /**
       * @preview 查看
       * @detail 明细
       */
      async handleTable(action, row) {
        const { id: reconBatchId, reconConfigId } = row;
        const params = { reconBatchId, reconConfigId, tenantId: this.$store.state.user?.userData?.tenantId };
        const loadingFn = async (fn) => {
          const loading = this.$loading({
            lock: true,
            text: '正在处理，请稍候',
            background: 'rgba(0, 0, 0, 0.5)',
          });
          try {
            await fn();
          } finally {
            loading.close();
          }
        };
        switch (action) {
          case 'download':
            const a = document.createElement('a');
            a.href = row.fileUrl;
            const suffix = row.fileUrl.split('.').pop() || '';
            a.download = `${row.id}-${row.reconName}-文件下载.${suffix}`;
            a.target = '_blank';
            a.click();
            break;
          case 'retry':
            await loadingFn(() => Api.baseApi(params, 'handRetry'));
            this.$message.warning('正在重试对账，请稍后查看结果');
            this.getTableData();
            break;
          case 'retryRecon':
            let disabled = true;
            let t;
            let ins;
            let confirmEl;
            const cancel = () => {
              clearInterval(t);
              confirmEl?.classList.remove('is-disabled');
            };
            this.$confirm('重新对账将撤销原对账结果（包括手动平账），确定重新对账？', '提示', {
              dangerouslyUseHTMLString: true,
              confirmButtonText: '确认',
              cancelButtonText: '取消',
              customClass: 'danger-msg small-btn',
              confirmButtonClass: '__confirm',
              closeOnClickModal: false,
              closeOnPressEscape: false,
              beforeClose: async (act, instance, done) => {
                if (act === 'confirm') {
                  if (!disabled) {
                    await loadingFn(() => Api.baseApi(params, 'handRetryRecon'));
                    this.$message.success('操作成功');
                    this.getTableData();
                    done();
                  }
                } else {
                  cancel();
                  done();
                }
              },
            });
            this.$nextTick(() => {
              let i = 5;
              confirmEl = document.querySelector('.__confirm');
              ins = confirmEl.__vue__.$parent;
              confirmEl.classList.add('is-disabled');
              ins.confirmButtonText = `确认(${i}s)`;
              t = setInterval(() => {
                i--;
                if (i === 0) {
                  ins.confirmButtonText = `确认`;
                  disabled = false;
                  cancel();
                } else {
                  ins.confirmButtonText = `确认(${i}s)`;
                }
              }, 1000);
            });
            break;
          case 'detail':
            this.dialogDetailShow = true;
            this.uData = row;
            break;
          default:
            break;
        }
      },
    },
  };
</script>
<style lang="scss">
  .loose-box {
    line-height: 20px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    span {
      color: #f55021;
      font-weight: bold;
    }
  }
</style>
