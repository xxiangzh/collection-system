<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table @action="handleEvent" />
    </div>
    <dialog-form v-if="dialogFormData.show" v-model="dialogFormData.show" :dialogData="dialogFormData.data" />
    <dialog-audit v-if="dialogAuditData.show" v-model="dialogAuditData.show" :dialogData="dialogAuditData.data" />
    <dialog-edit-reading
      v-if="dialogEditReadingData.show"
      v-model="dialogEditReadingData.show"
      :dialogData="dialogEditReadingData.data"
    />
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogAudit from './component/DialogAudit.vue';
  import DialogEditReading from './component/DialogEditReading.vue';
  import Api from './service/api';

  export default {
    name: 'chargeDetail',
    components: {
      SearchForm,
      pageOperation,
      pageTable,
      DialogForm,
      DialogAudit,
      DialogEditReading,
    },
    data() {
      return {
        selectedRows: [],
        dialogFormData: {
          show: false,
          data: {},
        },
        dialogAuditData: {
          show: false,
          data: {},
        },
        dialogEditReadingData: {
          show: false,
          data: {},
        },
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      async handleEvent(type, row) {
        console.log(type, row);
        switch (type) {
          case 'checked':
            this.selectedRows = row;
            break;
          case 'detail':
            this.dialogFormData = {
              show: true,
              data: {
                isEdit: false,
                ...row,
              },
            };
            break;
          case 'update':
            this.dialogFormData = {
              show: true,
              data: {
                isEdit: true,
                ...row,
              },
            };
            break;
          case 'updatePriorPeriodReading':
          case 'updateCurrentPeriodReading':
            this.dialogEditReadingData = {
              show: true,
              data: {
                ...row,
                type,
              },
            };
            break;
          case 'audit':
            const { chargeObjectId, chargeObjectType, customerId, customerType, id, productId } = row;
            const params = { chargeObjectId, chargeObjectType, customerId, customerType, id, productId };
            const { data } = await Api.baseApi({ ...params }, 'recheckPre');
            if (!data.canConfirmFlag || data.preListVOList.length > 1) {
              this.dialogAuditData = {
                show: true,
                data,
              };
            } else {
              await this.$confirm(
                `复核通过将不支持修改，${row.meterBuzType === 1 ? '并会自动生成客户应收账，' : ''}是否复核通过？`,
                '复核',
                {
                  dangerouslyUseHTMLString: true,
                  confirmButtonText: '复核通过',
                  cancelButtonText: '返回',
                  customClass: 'danger-msg small-btn',
                }
              );
              await Api.baseApi(data.validDtoList, 'recheckConfirm');
              this.getTableData();
              this.$message.success('操作成功');
            }
            break;
          case 'batchAudit':
            if (!this.selectedRows?.length) {
              return this.$message.warning('请选择数据');
            }
            const loading = this.$loading({
              lock: true,
              text: '批量复核中...',
              background: 'rgba(0, 0, 0, 0.5)',
            });
            try {
              const {
                data: { allFlag, engyReadingRecheckPreVOList },
              } = await Api.baseApi(this.selectedRows, 'recheckPreBatch');
              await this.$confirm(
                `${
                  !allFlag
                    ? `<div style="background: #F3F6FB;padding: 6px 17px;position: absolute;top: -25px;left: -40px;width: calc(100% + 80px);font-size: 13px;color: #666666;line-height: 18px;display: flex;align-items: center;column-gap: 10px;"><i class="el-icon-warning" style="font-size: 16px;color: #2D73DA;"></i>说明：该房间存在分表且未完成抄表的数据已自动忽略</div>`
                    : ''
                }<div style="padding-top: ${!allFlag ? '30px' : '0'};">复核通过将不支持修改，${
                  this.selectedRows[0]?.meterBuzType === 1 ? '并会自动生成客户应收账，' : ''
                }是否复核通过？</div>`,
                '复核',
                {
                  dangerouslyUseHTMLString: true,
                  confirmButtonText: '复核通过',
                  cancelButtonText: '返回',
                  customClass: 'danger-msg small-btn',
                }
              );
              await Api.baseApi(engyReadingRecheckPreVOList, 'recheckConfirmBatch');
              this.getTableData();
              this.$message.success('操作成功');
            } catch (error) {
              console.log(error);
            }
            loading.close();
            break;
          default:
            break;
        }
      },
    },
  };
</script>
