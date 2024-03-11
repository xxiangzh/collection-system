<template>
  <BatchBySpaceDialog
    v-bind="$attrs"
    v-on="$listeners"
    :dialogData="dialogData"
    :rightTable="rightTable"
    :dialogWidth="'1400px'"
    @getRightTable="getRightTable"
    @onSubmit="onBatchSubmit"
    :getLeftApi="{
      space: 'recoilSpace',
      parkLot: 'recoilParkLot',
    }"
    :leftColumns="{
      space: 'recoilSpace',
      parkLot: 'recoilParkLot',
    }"
    :showFooter="false"
    ref="dialog"
  />
</template>

<script lang="jsx">
  import BatchBySpaceDialog from '@/components/BatchBySpaceDialog/index.vue';
  import Api from '../service/api';
  import { formatTime } from '@/utils/util.js';

  export default {
    name: 'DialogRecoil',
    props: ['dialogData'],
    components: {
      BatchBySpaceDialog,
    },

    data() {
      return {
        rightTable: {
          tableData: [],
          loading: false,
          tableColumns: [
            {
              title: '楼栋单元',
              width: 95,
              field: 'buildingName',
            },
            {
              title: '房间号',
              field: 'roomName',
            },
            {
              title: '客户名称',
              field: 'customerName',
            },
            {
              title: '收费项',
              width: 95,
              field: 'productName',
            },
            {
              title: '应收月份',
              field: 'receivableMonth',
              render: (h, { row }) => <div>{formatTime(row.receivableMonth, '{y}-{m}')}</div>,
            },
            {
              title: '计费月份',
              field: 'feeMonth',
              render: (h, { row }) => <div>{formatTime(row.feeMonth, '{y}-{m}')}</div>,
            },
            {
              title: '计费周期',
              width: 180,
              field: 'feeCycle',
            },
          ],
        },
        tableMap: new Map(),
        queryForm: {},
      };
    },
    methods: {
      async getRightTable(value, selectionRows, _customerType) {
        this.queryForm = value || {};
        if (value) {
          try {
            this.rightTable.loading = true;
            this.tableMap = new Map();
            const _form =
              _customerType !== 'building'
                ? {
                    productIdList: value.productIdList,
                    chargeObjectInfoList: selectionRows.map((i) => ({
                      chargeObjectId: i.chargeObjectId,
                      chargeObjectType: i.chargeObjectType,
                      customerId: i.customerId,
                      customerType: i.customerType,
                    })),
                  }
                : value;
            const { data } = await Api.baseApi({ ..._form, projectId: this.dialogData.data.projectId }, 'getRec');
            this.rightTable.tableData = data.map((i) => {
              const { chargeObjectId, chargeObjectType, customerId, customerType, masterOwnerId, productId, receivableMonth } = i;
              const _id = `${chargeObjectId}${chargeObjectType}${customerId}${customerType}${masterOwnerId}${productId}${receivableMonth}`;
              const newItem = {
                ...i,
                id: _id,
              };
              this.tableMap.set(_id, newItem);
              return newItem;
            });
            this.rightTable.loading = false;
          } catch (error) {
            if (`${error}`.indexOf('cancel') === -1) {
              this.rightTable.loading = false;
            }
          }
        } else {
          Api.cancel();
          this.rightTable.loading = false;
          this.rightTable.tableData = [];
        }
      },
      async onBatchSubmit(list) {
        this.$refs.dialog.submitLoading = true;
        try {
          await Api.baseApi(
            {
              chargeObjects: list.map((item) => {
                return {
                  chargeObjectId: item.chargeObjectId,
                  chargeObjectName: item.chargeObjectName,
                  chargeObjectType: item.chargeObjectType,
                  customerId: item.customerId,
                  customerType: item.customerType,
                };
              }),
              projectId: this.dialogData.data.projectId,
              whole: false,
              receivableMonth: formatTime(new Date(new Date().getFullYear(), new Date().getMonth(), 1), '{y}-{m}-{d}'),
              productIds: this.queryForm.productIdList,
            },
            'batchCreate',
            {
              timeout: 300 * 1000,
              retry: 0,
            }
          );
          this.$refs.dialog.submitLoading = false;
          this.$message.success('操作成功');
          this.$emit('input', false);
          this.$store.dispatch(`table/getTableData`);
        } catch (error) {
          this.$refs.dialog.submitLoading = false;
        }
      },
    },
  };
</script>
