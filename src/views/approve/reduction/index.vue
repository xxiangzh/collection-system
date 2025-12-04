<template>
  <div>
    <search-form ref="search" />
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table ref="table" @action="handleEvent" @select="selectedRows = $event" />
    </div>
    <DialogCheck v-if="dialogCheckData.show" v-model="dialogCheckData.show" :dialogData="dialogCheckData" />
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import DialogCheck from './component/DialogCheck.vue';
  import Api from './service/api';

  export default {
    name: 'reduction',
    components: {
      SearchForm,
      pageOperation,
      pageTable,
      DialogCheck,
    },
    data() {
      return {
        selectedRows: [],
        dialogCheckData: {
          show: false,
          data: {},
        },
        deactivated: false,
      };
    },
    deactivated() {
      this.deactivated = true;
    },
    activated() {
      if (this.deactivated) {
        this.getTableData();
      }
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      /**
       * @detail 详情
       */
      async handleEvent(type, value) {
        const params = this.$refs.search.getFormData();
        switch (type) {
          case 'detail':
            this.$router.push({
              path: `/approve/reduction/detail/${value.id}`,
            });
            break;
          case 'examineBatch':
            if (!this.selectedRows.length) {
              this.$message.warning('请选择需要操作的数据');
              return;
            }
            const idList = this.selectedRows.map((row) => row.id);
            await Api.baseApi(
              {
                idList,
              },
              'flowApprovalVerify'
            );
            this.dialogCheckData = {
              show: true,
              isBatchApprove: true,
              data: {
                idList,
              },
              success: () => {
                setTimeout(() => {
                  this.$refs.table.$refs.table.clearSelection();
                  this.getTableData();
                }, 1000);
              },
            };
            break;
          case 'reExamineBatch':
            // if (!params.updateTime) {
            //   this.$message.warning('请先选择审批更新时间');
            //   return;
            // }
            if (!this.selectedRows.length) {
              this.$message.warning('请选择需要操作的数据');
              return;
            }
            const text = `已选择审批条数 <span style="color: #2d73da">${this.selectedRows.length}</span> 条，请确认是否全部反审？`;
            this.$confirm(text, '批量反审', {
              dangerouslyUseHTMLString: true,
              confirmButtonText: '确认',
              cancelButtonText: '取消',
              customClass: 'danger-msg small-btn',
              center: true,
              beforeClose: async (act, instance, done) => {
                try {
                  if (act === 'confirm') {
                    instance.confirmButtonLoading = true;
                    await Api.baseApi(
                      {
                        idList: this.selectedRows.map((row) => row.id),
                      },
                      'oppApproval'
                    );
                    this.$message.success('操作成功');
                    this.$refs.table.$refs.table.clearSelection();
                    this.getTableData();
                    done();
                  } else {
                    done();
                    instance.confirmButtonLoading = false;
                  }
                } finally {
                  instance.confirmButtonLoading = false;
                }
              },
            });
            break;
          case 'queryArrears':
            await Api.baseApi(params, 'refreshArrearsFlag');
            this.$message.success('查询完成');
            this.getTableData();
            break;
          case 'cancel':
            await this.$confirm('请确认是否驳回审批？', '提示', {
              confirmButtonText: '确认',
              cancelButtonText: '取消',
              customClass: 'danger-msg small-btn',
              center: true,
            });
            const loading = this.$loading({
              lock: true,
              text: '处理中，请稍等',
              background: 'rgba(0, 0, 0, 0.5)',
              fullscreen: true,
            });
            try {
              await Api.baseApi(
                {
                  approvalIdeas: '',
                  approvalStatus: 'REJECTED',
                  idList: [value.id],
                },
                'flowApproval'
              );
              setTimeout(() => {
                this.$message.success('操作成功');
                this.getTableData();
                loading.close();
              }, 1000);
            } catch (error) {
              loading.close();
            }
            break;
          default:
            break;
        }
      },
    },
  };
</script>
