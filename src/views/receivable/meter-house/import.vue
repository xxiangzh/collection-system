<template>
  <div class="table-content" v-loading="isLoading">
    <div class="table">
      <elm-table
        border
        :columns="columns"
        :data="tableData"
        :highlight-current-row="false"
        :listQuery.sync="params"
        :queryParams="GLOBAL.queryField"
        :showPagination="false"
        height="calc( 100vh - 240px )"
      />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData" @save="handleEditSave"></dialog-form>
    <price-detail :data="ladderPriceJson" v-if="dialogDetailShow" v-model="dialogDetailShow"></price-detail>
    <div class="foot-operation">
      <el-button type="primary" @click="handleClick('save')">保存</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </div>
  </div>
</template>

<script lang="jsx">
  import { QUERY_DATA } from '@/store/Enums';
  import DialogForm from './component/DialogForm.vue';
  import { importSave } from './service/interactors';
  import PriceDetail from './component/PriceDetail.vue';

  export default {
    name: 'PageTable',
    components: {
      DialogForm,
      PriceDetail,
    },
    data() {
      return {
        ladderPriceJson: [],
        dialogDetailShow: false,
        tableData: [],
        columns: [
          {
            label: '物业项目',
            prop: 'projectName',
            width: 140,
            fixed: 'left',
            showOverflowTooltip: true,
          },
          {
            label: '公区',
            prop: 'publicArea',
            showOverflowTooltip: true,
            fixed: 'left',
            width: 140,
          },
          {
            label: '楼栋单元',
            prop: 'buildUnitName',
            showOverflowTooltip: true,
            fixed: 'left',
            width: 140,
          },
          {
            label: '房号',
            prop: 'roomNo',
            fixed: 'left',
            width: 140,
          },
          {
            label: '计费对象类型',
            prop: 'chargeObjectTypeText',
            fixed: 'left',
            width: 140,
          },
          {
            label: '客户名称',
            prop: 'customerName',
            fixed: 'left',
            width: 140,
          },
          {
            label: '收费项',
            prop: 'productName',
            showOverflowTooltip: true,
            width: 140,
          },
          {
            label: '上期读数',
            prop: 'priorPeriodReading',
            showOverflowTooltip: true,
          },
          {
            label: '本期读数',
            prop: 'currentPeriodReading',
            showOverflowTooltip: true,
          },
          {
            label: '本期用量',
            prop: 'currentPeriodUsage',
            showOverflowTooltip: true,
            render: (h, { row, column }) => (
              <span class={row.costWarnThreshold > 0 && row.currentPeriodUsage > row.costWarnThreshold ? 'warning-color' : ''}>
                {row[column.property]}
              </span>
            ),
          },
          {
            label: '倍率',
            prop: 'magnification',
            showOverflowTooltip: true,
          },
          {
            label: '单价',
            prop: 'price',
            showOverflowTooltip: true,
            render: (h, { row }) =>
              row.price.includes('[') ? (
                <el-button type="text" size="medium" onClick={() => this.handlePriceDetail(row)}>
                  详情
                </el-button>
              ) : (
                <span>{row.price}</span>
              ),
          },
          {
            label: '金额',
            prop: 'amount',
            showOverflowTooltip: true,
          },
          {
            label: '应收金额',
            prop: 'receivableAmount',
            showOverflowTooltip: true,
          },
          {
            label: '应收月份',
            prop: 'receivableMonth',
            showOverflowTooltip: true,
          },
          {
            label: '抄表时间',
            prop: 'readingTime',
            showOverflowTooltip: true,
          },
          {
            label: '操作',
            width: 80,
            prop: 'name',
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  <el-button type="text" size="medium" on-click={() => this.handleTableClick(row)}>
                    修改
                  </el-button>
                </div>
              );
            },
          },
        ],
        params: QUERY_DATA,
        dialogShow: false,
        uData: null,
        isLoading: false,
      };
    },
    created() {
      this.getTableList();
    },
    props: {
      data: {
        type: Array,
        default: () => [],
      },
    },
    methods: {
      // 获取表格数据
      async getTableList() {
        this.tableData = this.data;
        this.tableData.forEach((i, index) => {
          i.id = index;
        });
      },
      // 点击修改
      handleTableClick(row) {
        this.uData = { ...row, source: 'import' };
        this.dialogShow = true;
      },
      // 修改
      handleEditSave(row) {
        this.$message.success('修改成功');
        this.tableData = this.tableData.map((i) => {
          return i.id === row.id ? row : i;
        });
      },
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.isLoading = true;
            try {
              await importSave(this.tableData);
              this.isLoading = false;
              this.$emit('cancel');
            } catch (error) {
              this.isLoading = false;
            }
            break;
          case 'cancel':
            // this.$router.back();
            this.$emit('cancel');
            break;
          default:
            break;
        }
      },
      // 阶梯计价
      handlePriceDetail(row) {
        this.dialogDetailShow = true;
        const ladderPriceJson = JSON.parse(row.price);
        this.ladderPriceJson = ladderPriceJson.map((i, index) => {
          i.end = ladderPriceJson[index + 1]?.start;
          return i;
        });
      },
    },
  };
</script>
