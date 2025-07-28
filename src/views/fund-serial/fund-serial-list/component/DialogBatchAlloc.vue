<template>
  <div>
    <el-dialog
      title="批量平账"
      @close="handleClick('cancel')"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogShow"
      width="95%"
      top="40px"
      v-loading="loading"
    >
      <elm-form
        :ref-obj.sync="searchFormData.ref"
        :data="searchFormData.data"
        :rules="searchFormData.rules"
        :field-list="searchFormData.fieldList"
        :btnList="searchFormData.btnList"
        :list-type-info="listTypeInfo"
        @handleEvent="handleEvent"
        @handleClick="handleClick"
        label-width="110px"
        inline
      >
        <template v-slot:form-tranAmount>
          <div class="input-range">
            <el-input
              v-model="searchFormData.data.tranAmountStart"
              v-inputLimit="{ limit: 2, type: '+', min: 0 }"
              @blur="blur('min')"
            />
            <span>-</span>
            <el-input
              v-model="searchFormData.data.tranAmountEnd"
              v-inputLimit="{ limit: 2, type: '+', min: 0 }"
              @blur="blur('max')"
            />
          </div>
        </template>
        <template v-slot:form-tranTime>
          <el-date-picker
            v-model="searchFormData.data.tranTime"
            v-bind="tranTimeEl"
            @change="handleEvent('tranTime', searchFormData.data.tranTime)"
            @blur="tranTimeEl.setDisabledDate()"
          />
        </template>
      </elm-form>
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        label-width="auto"
        inline
        @handleEvent="handleEvent"
        class="input-form"
      />
      <elm-vxe-table
        ref="table"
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
        @selection-change="handleSelectionChange"
        class="mb-15"
      />
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('save')" :disabled="loading">提交</el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  import { generateTimeEl, SEARCH_FIELD_LIST_BATCH_ALLOC } from '../constant/searchFields';
  import { FIELD_LIST_BATCH_ALLOC } from '../constant/fields';
  import { COLUMNS_BATCH_ALLOC } from '../constant/columns';
  import Api from '../service/api';
  import { formatTime, deepClone } from '@/utils/util.js';
  import tableApi from '@/api/tables';
  import { getFundsTreeList } from '../service/interactors';

  export default {
    name: 'DialogPaymentClaim',
    props: {},
    data() {
      const date = new Date();
      const tranTimeEnd = formatTime(date, '{y}-{m}-{d} 23:59:59');
      // 提前31天
      const tranTimeStart = formatTime(new Date(date.getTime() - 30 * 24 * 60 * 60 * 1000), '{y}-{m}-{d} 00:00:00');
      return {
        columns: [
          {
            type: 'selection',
            width: '40px',
            fixed: 'left',
          },
          ...COLUMNS_BATCH_ALLOC,
          {
            label: '组织机构',
            prop: 'projectId',
            fixed: 'right',
            width: 320,
            render: (h, { row }) => (
              <elm-tree-select
                style="width: 100%"
                default-props={{
                  label: 'name',
                  value: 'id',
                }}
                options={this.listTypeInfo.deptList}
                v-model={row.projectId}
                onChange={(val) => {
                  row.projectName = this.listTypeInfo.flatDeptList?.find((i) => i.id === val)?.name;
                }}
                filterable
                popper-class="tree-select-popper"
              ></elm-tree-select>
            ),
          },
          {
            label: '平账金额',
            prop: 'inputAmount',
            fixed: 'right',
            width: 120,
            render: (h, { row }) => (
              <el-input
                v-model={row.inputAmount}
                v-inputLimit={{ limit: 2, type: '+', min: 0, max: row.notAllocAmount }}
                onChange={() => this.calcAmount()}
              />
            ),
          },
          {
            label: '手续费',
            prop: 'inputFee',
            fixed: 'right',
            width: 100,
            render: (h, { row }) => (
              <el-input
                v-model={row.inputFee}
                v-inputLimit={{ limit: 2, type: '+', min: 0 }}
                onChange={() => this.calcAmount()}
              />
            ),
          },
          {
            label: '备注',
            prop: 'remark',
            width: 160,
            fixed: 'right',
            render: (h, { row }) => <span>{row.remark}</span>,
          },
        ],
        tableData: [],
        total: 0,
        params: {
          pageNo: 1,
          pageSize: 100,
        },
        selectedRows: [],
        form: {},
        initSearchData: {
          accountNoArr: [],
          tranTime: [tranTimeStart, tranTimeEnd],
          tranTimeStart,
          tranTimeEnd,
          allocStateList: ['NOT', 'PART'],
        },
        searchFormData: {
          data: {},
          ref: null,
          rules: {},
          fieldList: SEARCH_FIELD_LIST_BATCH_ALLOC,
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
        },
        formData: {
          ref: null,
          rules: {},
          fieldList: FIELD_LIST_BATCH_ALLOC,
        },
        loading: false,
        dialogShow: true,
        listTypeInfo: {
          accountNoList: [], // 本方开户行账户
          allocWayList: [
            { label: '手动平账', value: 'HAND' },
            { label: '自动平账', value: 'AUTO' },
            { label: '组合平账', value: 'MIX' },
          ], // 平账方式
          serialTypeList: [
            { label: '转账', value: 'TRA' },
            { label: '提现', value: 'WIT' },
          ], // 类型
          fundTranTypeList: [
            { label: '收入', value: 'IN' },
            { label: '支出', value: 'OUT' },
          ], // 交易类型
          deptListExcludeProject: [],
          deptList: [],
        },
        calcLoading: false,
        tranTimeEl: generateTimeEl(),
        deptIdList: [],
      };
    },
    async created() {
      [this.listTypeInfo.deptList = []] = await Promise.all([getFundsTreeList(), this.getFundsTreeList()]);
      const flatDeptList = [];
      const flatItem = (arr = []) => {
        arr.forEach((item) => {
          flatDeptList.push(item);
          flatItem(item.children);
        });
      };
      flatItem(this.listTypeInfo.deptList);
      this.listTypeInfo.flatDeptList = flatDeptList;

      await this.getAccountNoList();
      this.init();
    },
    computed: {},
    watch: {},
    methods: {
      async init() {
        this.searchFormData.data = deepClone(this.initSearchData);
        this.getTableData();
      },
      async getFundsTreeList() {
        this.listTypeInfo.deptListExcludeProject = await getFundsTreeList({ isIncludeProject: false });
        const deptIdList = [];
        const flatId = (arr = []) => {
          arr.forEach((item) => {
            deptIdList.push(item.id);
            flatId(item.children);
          });
        };
        flatId(this.listTypeInfo.deptListExcludeProject);
        this.deptIdList = deptIdList;
      },
      async getAccountNoList() {
        console.log('getAccountNoList');
        const { deptId } = this.searchFormData.data;
        const deptIds = deptId ? deptId.split(',') : this.deptIdList;
        const { data } = deptIds?.length
          ? await Api.baseApi(
              {
                // projectIds: this.searchFormData.data.projectIdList,
                deptIds,
              },
              'bankInfoList'
            )
          : { data: [] };
        const accountNoList = [];
        data.forEach((i) => {
          accountNoList.push({
            label: `${i.name} ${i.bankNo}`,
            value: i.bankNo,
          });
        });
        this.listTypeInfo.accountNoList = accountNoList;
      },
      async getTableData() {
        const { accountNoArr } = this.searchFormData.data;
        const accountNoList =
          accountNoArr && accountNoArr.length > 0 ? accountNoArr : this.listTypeInfo.accountNoList.map((i) => i.value);
        const params = {
          ...this.searchFormData.data,
          accountNoList,
          ...this.params,
        };
        const {
          data: { records, total },
        } = await tableApi.pageList(params, this.$route.meta.typeName);
        this.tableData = records.map((i) => ({
          ...i,
          remark: undefined,
          inputAmount: i.notAllocAmount,
          inputFee: 0,
          projectId: undefined,
          projectName: undefined,
        }));
        this.total = total;
        this.handleSelectionChange([]);
      },
      calcAmount() {
        this.$refs.table?.$refs.elmTable?.updateFooter();
      },
      handleSelectionChange(rows) {
        this.selectedRows = rows;
        this.calcAmount('rows');
      },
      getSummaries(param) {
        const { columns } = param;
        const sums = [];
        columns.forEach((column, index) => {
          if (index === 1) {
            sums[index] = '总计';
            return;
          }
          if (['tranAmount', 'allocAmount', 'notAllocAmount', 'inputAmount', 'inputFee'].includes(column.property)) {
            const values = this.selectedRows.map((item) => Number(item[column.property]));
            sums[index] = values
              .reduce((prev, curr) => {
                return prev.plus(curr || 0);
              }, this.Big(0))
              .toNumber();
          }
        });

        return sums;
      },
      async handleEvent(evName, val) {
        switch (evName) {
          case 'tranTime':
            this.searchFormData.data.tranTimeStart = val ? val[0] : '';
            this.searchFormData.data.tranTimeEnd = val ? val[1] : '';
            break;
          case 'tranAmount':
            this.searchFormData.data.tranAmountStart = val ? val[0] : '';
            this.searchFormData.data.tranAmountEnd = val ? val[1] : '';
            break;
          case 'deptId':
            this.tableData.forEach((item) => {
              item.projectId = val;
              item.projectName = this.listTypeInfo.flatDeptList?.find((i) => i.id === val)?.name;
            });
            break;
          case 'remark':
            this.tableData.forEach((item) => {
              item.remark = val;
            });
            break;
          default:
            break;
        }
      },
      blur(type) {
        const { tranAmountStart, tranAmountEnd } = this.searchFormData.data;
        switch (type) {
          case 'min':
            const max = tranAmountEnd != null ? tranAmountEnd : 99999999999;
            if (this.Big(tranAmountStart || 0).gt(max)) {
              this.searchFormData.data.tranAmountStart = max;
            }
            break;
          case 'max':
            const min = tranAmountStart != null ? tranAmountStart : 0;
            if (this.Big(tranAmountEnd || 0).lt(min)) {
              this.searchFormData.data.tranAmountEnd = min;
            }
            break;
          default:
            break;
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            await this.getTableData();
            break;
          case 'reset':
            this.init();
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          case 'save':
            if (!this.selectedRows.length) {
              this.$message.warning('请选择数据');
              return;
            }
            for (let i = 0; i < this.selectedRows.length; i++) {
              const item = this.selectedRows[i];
              if (!item.projectId) {
                this.$message.warning('请选择组织机构');
                return;
              }
              if (this.Big(item.inputAmount || 0).lte(0)) {
                this.$message.warning('平账金额不能小于0');
                return;
              }
              if (this.Big(item.inputFee || 0).gt(item.inputAmount || 0)) {
                this.$message.warning('手续费不能大于平账金额');
                return;
              }
            }
            this.loading = true;
            try {
              const params = {
                allocList: this.selectedRows.map((i) => ({
                  fundId: i.id,
                  orderFee: i.inputFee || 0,
                  projectId: i.projectId,
                  projectName: i.projectName,
                  reTranAmount: i.notAllocAmount,
                  remark: i.remark,
                  tranAmount: i.inputAmount,
                })),
              };
              await Api.baseApi(params, 'manualBatch');
              this.$message.success('操作成功');
              this.loading = false;
              this.$emit('input', false);
              this.$emit('refreshTable');
            } catch (error) {
              this.loading = false;
            }
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  .input-range {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 240px;
    border-radius: 4px;
    border: 1px solid #ddd;
    &::v-deep {
      .el-input {
        display: flex;
      }
      input {
        border: none;
      }
    }
  }
  .input-form {
    padding-top: 15px;
    border-top: 1px solid #eeeeee;
  }
</style>
<style lang="scss">
  .tree-select-popper {
    max-width: 700px !important;

    .el-select-dropdown__list {
      width: max-content;
      min-width: 100%;

      .el-select-dropdown__item {
        overflow: hidden !important;
        max-height: unset !important;
      }
    }

    .el-tree-node__content {
      padding-right: 8px;
    }

    .el-tree-node > .el-tree-node__children {
      overflow: unset;
    }
  }
</style>
