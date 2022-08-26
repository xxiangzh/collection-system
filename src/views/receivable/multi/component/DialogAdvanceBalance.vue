<template>
  <el-dialog
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogData.show"
    width="1200px"
    top="30px"
  >
    <div>
      <el-row class="dialogAdvanceBalance-table">
        <el-col :span="7">
          <elm-table
            :columns="columns"
            :data="tableData"
            highlight-current-row
            :showPagination="false"
            @current-change="handleCurrentChange"
            height="550"
            key="receivableMonth"
            class="dialogAdvanceBalance-table-l"
            ref="singleTable"
            v-loading="loading"
          />
        </el-col>
        <el-col :span="17">
          <elm-table
            :columns="columnsDetail"
            :data="tableDetailData"
            :highlight-current-row="false"
            :showPagination="false"
            max-height="500"
            class="dialogAdvanceBalance-table-r"
            v-loading="loadingDetail"
            key="receivableMonth"
          />
        </el-col>
      </el-row>
    </div>
    <div class="dialogAdvanceBalance-foot">
      <div style="display: flex; align-items: center">
        <div class="amount">
          合计: <span>{{ totalAmount }}</span
          >元
        </div>
      </div>
      <div>
        <el-button type="primary" @click="withdraw" :disabled="totalAmount == 0">退余额</el-button>
      </div>
    </div>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import Api from '../service/api';

  export default {
    name: 'DialogForm',
    props: ['dialogData'],
    data() {
      return {
        columns: [
          {
            label: '余额账户',
            prop: 'accountName',
            minWidth: '90',
            showOverflowTooltip: true,
          },
          {
            label: '余额',
            prop: 'balance',
            showOverflowTooltip: true,
          },
        ],
        columnsDetail: [
          {
            label: '业务时间',
            prop: 'businessTime',
            showOverflowTooltip: true,
            minWidth: '100',
          },
          {
            label: '财务编号',
            prop: 'serialNo',
            minWidth: '100',
            showOverflowTooltip: true,
          },
          {
            label: '发生金额',
            prop: 'amount',
            showOverflowTooltip: true,
            render: (h, { row }) => (
              // 始终保持为正数
              <span>{`${row.amount}`.replace('-', '')}</span>
              // <span>{row.amount < 0 ? `${-(row.amount / 1).toFixed(2)}` : (row.amount / 1).toFixed(2)}</span>
            ),
          },
          {
            label: '收费项',
            prop: 'productName',
            showOverflowTooltip: true,
          },
          {
            label: '预收类型',
            prop: 'advanceTypeText',
            showOverflowTooltip: true,
          },
        ],
        tableData: [],
        tableDetailData: [],
        loading: false,
        loadingDetail: false,
        detailData: {},
        totalAmount: 0,
      };
    },
    watch: {
      'dialogData.show': {
        handler(val) {
          if (val) {
            this.getTableList();
          }
        },
      },
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      async getTableList() {
        this.loading = true;
        const { data } = await Api.baseApi(this.dialogData.data, 'advanceContractDetails');
        this.detailData = data;
        this.tableData = data.advanceAccounts || [];
        this.totalAmount = Number(
          this.tableData.reduce((pre, cur) => {
            return pre.plus(cur.balance || 0);
          }, this.Big(0))
        );
        this.loading = false;
        // 显示默认收费项
        if (this.tableData.length) {
          this.setCurrent(this.tableData[0]);
        }
      },
      setCurrent(row) {
        this.$refs.singleTable.setCurrentRow(row);
      },
      async handleCurrentChange(row) {
        this.loadingDetail = true;
        const { data } = await Api.baseApi({ ...row, projectId: this.dialogData.data.proeject }, 'advanceDetailsHistory');
        this.tableDetailData = data;
        this.loadingDetail = false;
      },
      async withdraw() {
        try {
          const { contractNo, projectId, advanceAccounts } = this.detailData;
          await Api.baseApi(
            {
              contractNo,
              projectId,
              withdrawAmount: this.totalAmount,
              details: advanceAccounts.map((i) => {
                const { accountId, accountName, balance } = i;
                return {
                  accountId,
                  advanceName: accountName,
                  withdrawAmount: balance,
                };
              }),
            },
            'withdraw'
          );
          this.$message.success('退余额成功');
          await this.getTableData();
          this.$set(this.dialogData, 'show', false);
        } catch (error) {
          console.log(error);
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  ::v-deep .dialogAdvanceBalance {
    &-table {
      background: #f9f9f9;
      border: 1px solid #dddddd;
      &-r {
        padding: 10px;
      }
      &-l {
        .el-table::before {
          height: 0px;
        }
        .el-table--border {
          border: 0px;
        }
      }
    }
    &-foot {
      display: flex;
      justify-content: space-between;
      border: 1px solid #dddddd;
      border-top: 0px solid #dddddd;
      padding: 15px 10px;
    }
  }
</style>
