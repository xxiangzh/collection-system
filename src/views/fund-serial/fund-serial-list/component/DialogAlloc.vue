<template>
  <div>
    <el-dialog
      title="平账"
      @close="handleClick('cancel')"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogShow"
      width="80%"
      top="40px"
      v-loading="loading"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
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
        label-width="80px"
        inline
      >
        <template v-slot:form-deptId>
          <elm-tree-select
            ref="treeSelect"
            :default-props="{
              label: 'name',
              value: 'id',
            }"
            :options="listTypeInfo.deptList"
            :showCheckbox="true"
            v-model="searchFormData.data.deptId"
            :clearable="true"
            :filterable="true"
          >
          </elm-tree-select>
        </template>
      </elm-form>
      <elm-vxe-table
        ref="table"
        border
        :columns="columns"
        :data="tableData"
        :highlight-current-row="false"
        :showPagination="false"
        :max-height="500"
        show-summary
        :summary-method="getSummaries"
        @selection-change="handleSelectionChange"
        class="mb-15"
        v-loading="tableLoading"
      />
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        label-width="100px"
        inline
        @handleEvent="handleEvent"
      />
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('save')" :disabled="loading || tableLoading || calcLoading">提交</el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { SEARCH_FIELD_LIST_ALLOC } from '../constant/searchFields';
  import { FIELD_LIST_ALLOC } from '../constant/fields';
  import { COLUMNS_ALLOC } from '../constant/columns';
  import api from '../service/api';
  import { getFundsTreeList } from '../service/interactors';

  export default {
    name: 'DialogAlloc',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        columns: [
          ...COLUMNS_ALLOC,
          {
            label: '平账金额',
            minWidth: 80,
            prop: 'tranAmount',
            showOverflowTooltip: true,
            render: (h, { row }) => (
              <el-input
                v-model={row.tranAmount}
                v-inputLimit={{ limit: 2, type: '+', min: 0 }}
                onChange={() => this.handleEvent('tranAmount')}
              ></el-input>
            ),
          },
        ],
        tableData: [],
        selectedRows: [],
        form: {},
        searchFormData: {
          data: {},
          ref: null,
          rules: {},
          fieldList: SEARCH_FIELD_LIST_ALLOC,
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
        },
        formData: {
          ref: null,
          rules: {},
          fieldList: FIELD_LIST_ALLOC,
        },
        loading: false,
        dialogShow: true,
        listTypeInfo: { deptList: [] },
        calcLoading: false,
        tableLoading: false,
      };
    },
    created() {
      const { userName } = this.$store.state.user.userData;
      const { id, bankTranNo, smy, oppAccountName, oppAccountNo } = this.updateRow;
      this.form = {
        bankTranNo,
        allocAmount: 0,
        allocBy: userName,
        digest: smy,
        fundId: id,
        oppAccountName,
        oppAccountNo,
        reTranAmount: this.updateRow.notAllocAmount,
        remark: '',
      };
      this.getSelect();
    },
    computed: {},
    watch: {},
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async getSelect() {
        this.listTypeInfo.deptList = await getFundsTreeList();
      },
      async getTableData() {
        this.tableLoading = true;
        try {
          await new Promise((resolve) => {
            setTimeout(() => {
              this.$nextTick(() => {
                try {
                  const nodes = this.$refs.treeSelect.$refs.selectTree.getCheckedNodes();
                  this.tableData = nodes.map((node) => ({ projectId: node.id, projectName: node.name, tranAmount: '' }));
                  this.$nextTick(() => this.$refs.table?.$refs?.elmTable.toggleAllCheckboxRow(true));
                  this.handleSelectionChange(this.tableData);
                } catch (error) {
                  console.log(error);
                } finally {
                  resolve();
                }
              });
            }, 600);
          });
        } finally {
          this.tableLoading = false;
        }
      },
      calcAmount() {
        this.calcLoading = true;
        try {
          let tranAmount = this.Big(0);
          this.selectedRows.forEach((i) => {
            tranAmount = tranAmount.plus(i.tranAmount || 0);
          });
          this.form.allocAmount = tranAmount.toNumber();
          this.tableData = [...this.tableData];
        } catch (error) {
          console.log(error);
        } finally {
          this.calcLoading = false;
        }
      },
      handleSelectionChange(rows) {
        this.selectedRows = rows;
        this.calcAmount('rows');
      },
      getSummaries(param) {
        const { columns, data } = param;
        const sums = [];
        columns.forEach((column, index) => {
          if (index === 1) {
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
          case 'tranAmount':
            this.calcAmount('tranAmount');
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
            this.searchFormData.data.deptId = '';
            this.handleSelectionChange([]);
            this.getTableData();
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          case 'save':
            if (!this.selectedRows.length) {
              this.$message.warning('请选择数据');
              return;
            }
            const noTranAmountRow = this.selectedRows.find((row) => this.Big(row.tranAmount || 0).lte(0));
            if (noTranAmountRow) {
              this.$message.warning(`${noTranAmountRow.projectName}平账金额必须大于0`);
              return;
            }
            if (this.Big(this.form.allocAmount || 0).lte(0)) {
              this.$message.warning('本次平账金额必须大于0');
              return;
            }
            await Promise.all([this.formData.ref.validate()]);
            this.$confirm('您确定要平账吗', '确认', {
              dangerouslyUseHTMLString: true,
              confirmButtonText: '确定',
              cancelButtonText: '返回',
              customClass: 'danger-msg small-btn',
            })
              .then(async () => {
                this.loading = true;
                try {
                  const params = {
                    ...this.form,
                    allocProjects: this.selectedRows.map((item) => ({ ...item })),
                  };
                  await api.baseApi(params, 'manual');
                  this.$message.success('操作成功');
                  this.loading = false;
                  this.$emit('input', false);
                  this.$emit('refreshTable');
                } catch (error) {
                  this.loading = false;
                }
              })
              .catch(() => {});
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  .normal-dialog::v-deep {
    .elm-form {
      .wid_100 {
        width: 100%;
      }
      .el-form-item.one-line {
        width: 100%;
        height: 1px;
        margin-bottom: 0px !important;
      }
    }
  }
</style>
