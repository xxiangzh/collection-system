<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog dialogReceivableDetail"
    :visible.sync="dialogVisible"
    width="1200px"
    top="30px"
  >
    <div>
      <div class="project mb-25">{{ form.projectName }}-{{ form.chargeObjectName }}</div>
      <el-row class="dialogReceivableDetail-table">
        <el-col :span="7">
          <elm-table
            :columns="columns"
            :data="tableData"
            highlight-current-row
            :showPagination="false"
            @current-change="handleCurrentChange"
            height="550"
            key="receivableMonth"
            class="dialogReceivableDetail-table-l"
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
            class="dialogReceivableDetail-table-r"
            v-loading="loadingDetail"
            key="receivableMonth"
          />
        </el-col>
      </el-row>
    </div>
    <span slot="footer" class="dialog-footer">
      <div class="flex-between">
        <div class="amount">
          合计：<span>{{ totalAmount }}</span
          >元
        </div>
        <div>
          <el-button type="primary" @click="withdraw" :disabled="totalAmount == 0">退余额</el-button>
        </div>
      </div>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { fetch } from '../service/interactors';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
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
            label: '业务编号',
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
              // <span>{row.advanceType === 'ADVANCE_DEDUCT' && row.amount > 0 ? `-${row.amount}` : row.amount}</span>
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
        totalAmount: 0,
        detailData: {},
      };
    },
    computed: {
      dialogTitle() {
        return '预收余额';
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
        projectName: useProject().projectName,
        projectId: useProject().projectId,
      };
      this.getTableList();
    },
    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('table', ['getTableData']),
      async getTableList() {
        this.loading = true;
        const res = await fetch(this.form, 'advanceDetails');
        this.detailData = res;
        this.tableData = res?.advanceAccounts || [];
        this.totalAmount = Number(
          this.tableData.reduce((pre, cur) => {
            return pre.plus(cur.balance || 0);
          }, this.Big(0))
        );
        this.loading = false;
        // 显示默认收费项
        if (this.tableData.length) {
          this.setCurrent(this.tableData[0]);
          // this.advanceDetailsHistory(this.tableData[0]);
          // this.handleSelectionChange(this.tableData);
        }
      },
      setCurrent(row) {
        this.$refs.singleTable.setCurrentRow(row);
      },
      async handleCurrentChange(val) {
        this.advanceDetailsHistory(val);
      },
      async advanceDetailsHistory(val) {
        this.loadingDetail = true;
        this.tableDetailData = await fetch(
          {
            ...val,
            ...this.form,
          },
          'advanceDetailsHistory'
        );
        this.loadingDetail = false;
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'cancel':
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
      async withdraw() {
        try {
          const { chargeObjectId, chargeObjectType, customerId, customerType, projectId, advanceAccounts } = this.detailData;
          await fetch(
            {
              chargeObjectId,
              chargeObjectType,
              customerId,
              customerType,
              projectId,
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
          setTimeout(async () => {
            this.$message.success('退余额成功');
            await this.getTableData();
            this.handleClick('cancel');
          }, 1000);
        } catch (error) {
          console.log(error);
        }
      },
    },
  };
</script>

<style lang="scss">
  .dialogReceivableDetail {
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
