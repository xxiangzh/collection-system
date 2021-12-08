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
      <div class="project mb-25">深圳***花园 1栋A座201</div>
      <div class="sub-descript">
        <svg-icon name="warning"></svg-icon>
        应收明细 <span>{{ 1 }}</span> 条， 应收金额<span> {{ 100 }}</span>
        元
      </div>
      <el-row class="dialogReceivableDetail-table">
        <el-col :span="12">
          <elm-table
            border
            :columns="columns"
            :data="tableData"
            highlight-current-row
            :showPagination="false"
            @current-change="handleCurrentChange"
            height="550"
            class="dialogReceivableDetail-table-l"
          />
        </el-col>
        <el-col :span="12">
          <elm-table
            border
            :columns="columns_r"
            :data="tableData"
            :highlight-current-row="false"
            :showPagination="false"
            max-height="500"
            class="dialogReceivableDetail-table-r"
          />
        </el-col>
      </el-row>
      <div class="dialogReceivableDetail-foot">
        <div>
          <div class="amount mb-10">缴费总额：<span>31256.21</span>元</div>
          <div class="liquidated">违约金：100.00 元</div>
        </div>
        <div>
          <el-button type="primary" @click="handleClick('scan')">扫码支付</el-button>
          <el-button type="primary" @click="handleClick('cash')">现金支付</el-button>
        </div>
      </div>
    </div>
    <pay v-if="dialogPayShow" v-model="dialogPayShow" :update-row="uData"></pay>
    <adjust-amount v-if="dialogAdjustAmountShow" v-model="dialogAdjustAmountShow" :update-row="uData"></adjust-amount>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import AdjustAmount from './AdjustAmount.vue';
  import Pay from './Pay.vue';
  import { arrearsDetailTable } from '../service/interactors';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    components: {
      Pay,
      AdjustAmount,
    },
    data() {
      return {
        dialogVisible: true,
        dialogPayShow: false,
        dialogAdjustAmountShow: true,
        uData: {},
        columns: [
          {
            type: 'selection',
            width: 50,
            reserveSelection: true,
          },
          {
            label: '应收月份',
            prop: 'totalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '应收金额',
            prop: 'totalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '违约金',
            prop: 'totalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '应收小计',
            prop: 'totalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '已收金额',
            prop: 'totalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '欠款',
            prop: 'totalAmount',
            showOverflowTooltip: true,
          },
        ],
        columns_r: [
          {
            label: '收费类别',
            prop: 'totalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '基本费',
            prop: 'totalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '违约金',
            prop: 'totalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '应收小计',
            prop: 'totalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '状态',
            prop: 'totalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '操作',
            width: 100,
            prop: 'name',
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'detail', row)}>
                    调整
                  </el-button>
                  <el-button type="text" size="medium" on-click={() => this.$emit('action', 'detail', row)}>
                    减免违约金
                  </el-button>
                </div>
              );
            },
          },
        ],
        tableData: [],
        loading: false,
      };
    },
    computed: {
      dialogTitle() {
        return '未收合计';
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
      };
      console.log(this.form, '表单');
      if (this.tableData.length) {
        this.setCurrent(this.tableData[0]);
      }
      // this.getTableList();
    },
    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      ...mapActions('selects', ['getSelectData']),
      async getTableList() {
        this.loading = true;
        const { columns, tableData } = await arrearsDetailTable(this.form);
        this.columns = columns;
        this.tableData = tableData;
        this.loading = false;
      },
      setCurrent(row) {
        this.$refs.singleTable.setCurrentRow(row);
      },
      handleCurrentChange(val) {
        this.currentRow = val;
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'scan':
            this.uData = { isScan: true };
            console.log(this.uData, 'dihfoiwfe');
            this.dialogPayShow = true;
            break;
          case 'cash':
            this.uData = { isScan: false };
            this.dialogPayShow = true;
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          default:
            break;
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
