<template>
  <div>
    <el-dialog
      title="平账明细"
      @close="handleClick('cancel')"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogShow"
      width="95%"
      top="40px"
      v-loading="loading"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <div class="title-container pb-15">
        <div class="title">流水详情</div>
        <!-- v-permission="'EXPORT'" -->
        <el-button @click="exportFile({ typeName: 'fund-serial-alloc-detail', fundId: updateRow.id, ...formData.data })"
          >导出</el-button
        >
      </div>
      <elm-vxe-table border :columns="columnsSummary" :data="tableDataSummary" :highlight-current-row="false" :max-height="500" />
      <div class="title-container pb-20 pt-20">
        <div class="title">平账详情</div>
      </div>
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :rules="formData.rules"
        :field-list="formData.fieldList"
        :btnList="formData.btnList"
        :list-type-info="listTypeInfo"
        @handleEvent="handleEvent"
        @handleClick="handleClick"
        label-width="auto"
        inline
      />
      <elm-vxe-table
        border
        :columns="columns"
        :data="tableData"
        :total="total"
        :listQuery.sync="params"
        :queryParams="GLOBAL.queryField"
        :highlight-current-row="false"
        :max-height="500"
        @pageChange="getTableData"
        show-summary
        :summary-method="getSummaries"
        class="mb-15"
      />
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { SEARCH_FIELD_LIST_DETAIL } from '../constant/searchFields';
  import { COLUMNS, COLUMNS_DETAIL } from '../constant/columns';
  import api from '../service/api';

  export default {
    name: 'DialogDetail',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        columns: [
          ...COLUMNS_DETAIL,
          {
            label: '操作',
            width: 80,
            fixed: 'right',
            render: (h, { row }) => {
              const BTN_ARR = {
                cancelAlloc: (
                  <el-button type="text" size="medium" on-click={() => this.cancelAlloc(row)} disabled={row.isCancel !== 0}>
                    取消平账
                  </el-button>
                ),
              };
              const SHOW_BTN_ARR = this.getPermissionBtn(Object.keys(BTN_ARR).filter((i) => BTN_ARR[i]));
              return this.TableHandleMore(h, BTN_ARR, SHOW_BTN_ARR);
            },
          },
        ],
        tableData: [],
        listTypeInfo: { deptList: [] },
        formData: {
          data: {},
          ref: null,
          rules: {},
          fieldList: SEARCH_FIELD_LIST_DETAIL,
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
        },
        loading: false,
        dialogShow: true,
        total: 0,
        params: {
          pageNo: 1,
          pageSize: 100,
        },
        columnsSummary: COLUMNS.filter((column) => column.type !== 'selection'),
        tableDataSummary: [this.updateRow],
      };
    },
    async created() {
      this.getTableData();
      const {
        data: { records },
      } = await api.baseApi({ pageNo: 1, pageSize: 500 }, 'getOrgList');
      this.listTypeInfo.deptList = records ?? [];
    },
    computed: {},
    watch: {},
    methods: {
      ...mapActions('upload', ['exportFile']),
      ...mapActions('selects', ['getSelectData']),
      async getTableData() {
        try {
          this.loading = true;
          const { id } = this.updateRow;
          const { deptId } = this.formData.data;
          const [
            {
              data: { records, total },
            },
            { data: dataSummary },
          ] = await Promise.all([
            api.baseApi(
              {
                ...this.params,
                ...this.formData.data,
                fundId: id,
                projectIds: deptId ? deptId.split(',') : [],
              },
              'detail'
            ),
            api.baseApi({ fundId: id }, 'serial'),
          ]);
          this.tableData = records;
          this.total = total;
          this.tableDataSummary = [dataSummary];
        } finally {
          this.loading = false;
        }
      },
      getSummaries(param) {
        const { columns, data } = param;
        const sums = [];
        columns.forEach((column, index) => {
          if (index === 0) {
            sums[index] = '总计';
            return;
          }
          if (['tranAmount'].includes(column.property)) {
            const values = data.map((item) => Number(item[column.property]));
            sums[index] = values
              .reduce((prev, curr) => {
                return prev.plus(curr || 0);
              }, this.Big(0))
              .toNumber();
          }
        });

        return sums;
      },
      // eslint-disable-next-line no-unused-vars
      async handleEvent(evName, val) {
        switch (evName) {
          default:
            break;
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            await this.getTableData();
            break;
          case 'cancel':
            this.$emit('input', false);
            this.$emit('refreshTable');
            break;
          default:
            break;
        }
      },
      async cancelAlloc(row) {
        this.$confirm('您确定要取消平账吗?', '确认', {
          dangerouslyUseHTMLString: true,
          confirmButtonText: '取消平账',
          cancelButtonText: '再想想',
          customClass: 'danger-msg small-btn',
        })
          .then(async () => {
            this.loading = true;
            try {
              await api.baseApi({ ...row }, 'cancelAlloc');
              this.$message.success('操作成功');
              this.getTableData();
            } catch (error) {
              console.log(error);
            } finally {
              this.loading = false;
            }
          })
          .catch(() => {});
      },
    },
  };
</script>

<style lang="scss" scoped>
  ::v-deep {
    .elm-form {
      border-bottom: 1px solid #eee;
    }
  }
  .title-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    .title {
      font-size: 16px;
      font-weight: bold;
      color: #333333;
      line-height: 22px;
      padding-left: 10px;
      border-left: 3px solid #2d73da;
    }
  }
</style>
