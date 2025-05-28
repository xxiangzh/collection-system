<template>
  <BatchBySpaceDialog
    v-bind="$attrs"
    v-on="$listeners"
    :dialogData="dialogData"
    :rightTable="rightTable"
    :dialogWidth="'1400px'"
    @getRightTable="getRightTable"
    @onSubmit="onBatchSubmit"
    @handleEvent="handleEvent"
    :sumUpFields="['amount']"
    :getLeftApi="{
      space: 'recoilSpace',
      parkLot: 'recoilParkLot',
    }"
    :leftColumns="{
      space: 'recoilSpace',
      parkLot: 'recoilParkLot',
    }"
    ref="dialog"
    withPublicArea
  />
</template>

<script lang="jsx">
  import BatchBySpaceDialog from '@/components/BatchBySpaceDialog/index.vue';
  import Api from '../service/api';

  const getRightTableColumns = (customerType) => {
    return [
      {
        title: '明细编码',
        field: 'no',
      },
      ...(customerType === 'publicArea'
        ? [
            {
              title: '公区名称',
              field: 'room',
            },
          ]
        : [
            {
              title: customerType === 'parkLot' ? '车场' : '楼栋单元',
              width: 95,
              field: 'buildUnit',
            },
            {
              title: customerType === 'parkLot' ? '车位号' : '房间号',
              field: 'room',
            },
          ]),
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
      },
      {
        title: '计费月份',
        field: 'feeMonth',
      },
      {
        title: '计费周期',
        field: 'generatePeriod',
      },
      {
        title: '缴费周期',
        width: 180,
        render: (h, { row }) => (
          <div>{!row.feeStartDate || !row.feeEndDate ? '' : `${row.feeStartDate} - ${row.feeEndDate}`}</div>
        ),
      },
      {
        title: '金额',
        field: 'amount',
      },
      {
        title: '反冲校验',
        field: 'reason',
      },
    ];
  };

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
          tableColumns: getRightTableColumns(),
        },
        tableMap: new Map(),
      };
    },
    methods: {
      async getRightTable(value, selectionRows, customerType) {
        if (value) {
          if (value?.publicAreaIdList?.length > 0) {
            value.spaceIdList = value.publicAreaIdList;
          }
          try {
            this.rightTable.loading = true;
            this.tableMap = new Map();
            const _form =
              customerType !== 'building' && customerType !== 'publicArea'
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
            const { data } = await Api.baseApi(
              { ..._form, projectId: this.dialogData.data.projectId },
              customerType === 'publicArea' ? 'getPublicAreaRecoil' : 'getRecoil'
            );
            this.rightTable.tableData = data.map((i) => {
              const newItem = {
                ...i,
                id: i.receivableId,
              };
              this.tableMap.set(i.receivableId, newItem);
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
          const { data: reasonList } = await Api.baseApi(
            {
              businessCode: 100101,
              chargeObjectList: list.map((item) => {
                return {
                  chargeObjectId: item.chargeObjectId,
                  chargeObjectType: item.chargeObjectType,
                  receivableMonth: item.receivableMonth,
                  receivableId: item.receivableId,
                  contractNo: item.contractNo,
                };
              }),
              projectId: this.dialogData.data.projectId,
            },
            'batchRecoilSave',
            {
              timeout: 300 * 1000,
              retry: 0,
            }
          );

          reasonList.forEach((i) => {
            const currentItem = this.tableMap.get(i.receivableId);
            this.tableMap.set(i.receivableId, {
              ...currentItem,
              reason: i.reason,
            });
          });
          this.rightTable.tableData = [];
          this.$nextTick(() => {
            this.rightTable.tableData = [...this.tableMap.values()];
            this.$refs.dialog.submitLoading = false;
          });
          this.$message.success('操作成功');
          this.$store.dispatch(`table/getTableData`);
        } catch (error) {
          this.$refs.dialog.submitLoading = false;
        }
      },
      handleEvent(ev, val) {
        switch (ev) {
          case 'customerType':
            this.rightTable.tableColumns = getRightTableColumns(val);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
