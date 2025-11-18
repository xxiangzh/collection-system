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
      <div style="margin-left: -20px">批量操作：</div>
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
      >
        <template slot="form-outSubjcode">
          <el-cascader
            style="width: 100%"
            v-model="form.outSubjcode"
            filterable
            placeholder="请选择支出费用类别"
            :options="outSubjectList"
            :props="{
              emitPath: false,
              value: 'subjcode',
              label: 'label',
              children: 'children',
            }"
            :show-all-levels="false"
            @change="handleEvent('outSubjcode')"
          ></el-cascader>
        </template>
        <template slot="form-inSubjcode">
          <el-cascader
            style="width: 100%"
            v-model="form.inSubjcode"
            filterable
            placeholder="请选择收入费用类别"
            :options="inSubjectList"
            :props="{
              emitPath: false,
              value: 'subjcode',
              label: 'label',
              children: 'children',
            }"
            :show-all-levels="false"
            @change="handleEvent('inSubjcode')"
          ></el-cascader>
        </template>
      </elm-form>
      <elm-vxe-table
        ref="table"
        border
        :columns="columns"
        :data="tableData"
        :highlight-current-row="false"
        :max-height="500"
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
  import { mapActions } from 'vuex';
  import { FIELD_LIST_BATCH_ALLOC } from '../constant/fields';
  import { COLUMNS_BATCH_ALLOC } from '../constant/columns';
  import Api from '../service/api';
  import { getFundsTreeList } from '../service/interactors';
  import { arrayToTree } from '@/utils/util.js';

  export default {
    name: 'DialogPaymentClaim',
    props: {
      dialogData: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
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
                disabled={!this.selectedRows.find((i) => i.id === row.id)}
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
                disabled={!this.selectedRows.find((i) => i.id === row.id)}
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
                disabled={!this.selectedRows.find((i) => i.id === row.id)}
                onChange={() => this.calcAmount()}
              />
            ),
          },
          {
            label: '费用类别',
            prop: 'subjcode',
            width: 160,
            fixed: 'right',
            render: (h, { row, column }) => {
              return (
                <el-cascader
                  style="width: 100%"
                  v-model={row[column.property]}
                  filterable
                  placeholder="请选择费用类别"
                  options={row.fundTranType === 'OUT' ? this.outSubjectList : this.inSubjectList}
                  attrs={{
                    props: {
                      emitPath: false,
                      value: 'subjcode',
                      label: 'label',
                      children: 'children',
                    },
                  }}
                  show-all-levels={false}
                  onChange={() => {
                    row.subjname = this.listTypeInfo.subjectList.find((item) => item.subjcode === row.subjcode)?.subjname;
                  }}
                  disabled={!this.selectedRows.find((i) => i.id === row.id)}
                ></el-cascader>
              );
            },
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
        selectedRows: [],
        form: {},
        formData: {
          ref: null,
          rules: {},
          fieldList: FIELD_LIST_BATCH_ALLOC,
        },
        loading: false,
        dialogShow: true,
        listTypeInfo: {
          deptList: [],
          subjectList: [],
        },
        calcLoading: false,
      };
    },
    async created() {
      [this.listTypeInfo.deptList = [], this.listTypeInfo.subjectList = []] = await Promise.all([
        getFundsTreeList(),
        this.getSelectData({
          apiName: 'subjectList',
          params: {},
          keepRest: true,
          format: false,
        }),
      ]);
      const flatDeptList = [];
      const flatItem = (arr = []) => {
        arr.forEach((item) => {
          flatDeptList.push(item);
          flatItem(item.children);
        });
      };
      flatItem(this.listTypeInfo.deptList);
      this.listTypeInfo.flatDeptList = flatDeptList;
    },
    mounted() {
      this.$nextTick(() => {
        this.tableData = this.dialogData.data.map(this.initRow);
        this.$nextTick(() => {
          this.$refs.table?.toggleAllSelection();
        });
      });
    },
    computed: {
      outSubjectList() {
        return (
          arrayToTree(this.listTypeInfo.subjectList, 'subjcode', 'psubjcode').find((item) => item.subjcode === '2')?.children ??
          []
        );
      },
      inSubjectList() {
        return (
          arrayToTree(this.listTypeInfo.subjectList, 'subjcode', 'psubjcode').find((item) => item.subjcode === '1')?.children ??
          []
        );
      },
    },
    watch: {},
    methods: {
      ...mapActions('selects', ['getSelectData']),
      calcAmount() {
        this.$refs.table?.$refs.elmTable?.updateFooter();
      },
      handleSelectionChange(rows) {
        const willSyncList = rows.filter((item) => !this.selectedRows.find((i) => i.id === item.id));
        this.syncList(willSyncList, ['deptId', 'remark', 'inputAmount', 'outSubjcode', 'inSubjcode']);
        this.tableData.forEach((item) => {
          if (!rows.find((i) => i.id === item.id)) {
            Object.assign(item, this.initRow(item));
          }
        });
        this.selectedRows = rows;
        this.calcAmount('rows');
      },
      initRow(row) {
        return {
          ...row,
          remark: undefined,
          inputAmount: 0,
          inputFee: 0,
          projectId: undefined,
          projectName: undefined,
          subjcode: '',
          subjname: '',
        };
      },
      syncList(list, keys = []) {
        const { deptId, remark, outSubjcode, outSubjname, inSubjcode, inSubjname } = this.form;
        list.forEach((item) => {
          if (keys.includes('deptId')) {
            item.projectId = deptId;
            item.projectName = this.listTypeInfo.flatDeptList?.find((i) => i.id === deptId)?.name;
          }
          if (keys.includes('remark')) {
            item.remark = remark;
          }
          if (keys.includes('inputAmount')) {
            item.inputAmount = item.notAllocAmount;
          }
          if (keys.includes('outSubjcode') && item.fundTranType === 'OUT') {
            item.subjcode = outSubjcode;
            item.subjname = outSubjname;
          }
          if (keys.includes('inSubjcode') && item.fundTranType === 'IN') {
            item.subjcode = inSubjcode;
            item.subjname = inSubjname;
          }
        });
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
      async handleEvent(evName) {
        switch (evName) {
          case 'deptId':
            this.syncList(this.selectedRows, ['deptId']);
            break;
          case 'remark':
            this.syncList(this.selectedRows, ['remark']);
            break;
          case 'outSubjcode':
            this.form.outSubjname = this.listTypeInfo.subjectList.find(
              (item) => item.subjcode === this.form.outSubjcode
            )?.subjname;
            this.syncList(this.selectedRows, ['outSubjcode']);
            break;
          case 'inSubjcode':
            this.form.inSubjname = this.listTypeInfo.subjectList.find((item) => item.subjcode === this.form.inSubjcode)?.subjname;
            this.syncList(this.selectedRows, ['inSubjcode']);
            break;
          default:
            break;
        }
      },
      async handleClick(evName) {
        switch (evName) {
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
              if (item.fundTranType === 'OUT' && !item.subjcode) {
                this.$message.warning('支出类型请选择费用类别');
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
                  subjcode: i.subjcode,
                  subjname: i.subjname,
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
  .input-form {
    padding-top: 15px;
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
