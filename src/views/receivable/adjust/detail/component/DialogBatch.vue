<template>
  <BatchBySpaceDialog
    ref="batchDialog"
    v-bind="$attrs"
    v-on="$listeners"
    :dialogData="dialogData"
    :rightTable="rightTable"
    @getRightTable="getRightTable"
    @onSubmit="onBatchSubmit"
    :sumUpFields="['balanceAmount', 'adjustAmount']"
    :monthRangeObj="{
      show: true,
      field: ['receivableMonthStart', 'receivableMonthEnd'],
      title: '应收月份',
    }"
  />
</template>

<script>
  import BatchBySpaceDialog from '@/components/BatchBySpaceDialog/index.vue';
  import Api from '../service/api';

  export default {
    name: 'DialogBatch',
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
              title: '明细编码',
              field: 'no',
            },
            {
              title: '楼栋单元',
              field: 'buildUnit',
            },
            {
              title: '房间号',
              field: 'room',
            },
            {
              title: '客户名称',
              field: 'customerName',
            },
            {
              title: '收费项',
              field: 'productName',
            },
            {
              title: '应收月份',
              field: 'receivableMonth',
            },
            {
              title: '应收金额',
              field: 'amount',
            },
            {
              title: '欠费金额',
              field: 'balanceAmount',
            },
            {
              title: '调整金额',
              field: 'adjustAmount',
              type: 'inputNumber',
              inputLimitProps: { limit: 2, type: '+-' },
              minOppositeField: 'balanceAmount',
            },
          ],
        },
      };
    },
    methods: {
      async getRightTable(value) {
        if (value) {
          try {
            this.rightTable.loading = true;
            const store = this.$store.state.menu?.buttonData || {};
            const commonBtnCode = store[this.$router.currentRoute.meta.rootPath]?.button || [];
            const { data } = await Api.baseApi(
              {
                ...value,
                projectId: this.dialogData.data.projectId,
                isAdjustAuthority: commonBtnCode.includes('IS_ADJUST'),
              },
              'batchAdjustList'
            );
            this.rightTable.tableData = data.map((i) => {
              return {
                ...i,
                id: i.receivableId,
                adjustAmount: undefined,
              };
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
        try {
          this.$refs.batchDialog.submitLoading = true;
          await Api.baseApi(
            {
              productList: list.filter((i) => Boolean(i.adjustAmount === 0 ? true : i.adjustAmount)),
              projectId: this.dialogData.data.projectId,
            },
            'batchSave'
          );
          this.$message.success('提交成功');
          this.$refs.batchDialog.submitLoading = false;
          this.$emit('input', false);
          this.$store.dispatch(`table/getTableData`);
        } catch (err) {
          this.$refs.batchDialog.submitLoading = false;
        }
      },
    },
  };
</script>
