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
      <div class="el-transfer">
        <div class="left-panel">
          <div class="panel-label">
            未选组织机构：
            <el-checkbox v-model="checkIncludeAllChildren">勾选父节点包含所有子节点</el-checkbox>
          </div>
          <div class="panel-content">
            <div class="panel-content__header">组织机构</div>
            <div class="panel-content__search">
              <el-input placeholder="请输入内容" prefix-icon="el-icon-search" v-model="searchValue" @input="handleSearch">
              </el-input>
            </div>
            <el-tree
              ref="tree"
              :props="props"
              :data="treeData"
              show-checkbox
              :node-key="props.value"
              default-expand-all
              @check="handleCheck"
              :filter-node-method="filterNode"
              :checkStrictly="!checkIncludeAllChildren"
            >
            </el-tree>
          </div>
        </div>
        <div class="el-transfer__buttons">
          <el-button type="primary" @click="addToRight" :disabled="checkedKeys.length === 0">
            <i class="el-icon-arrow-right"></i>
          </el-button>
          <el-button type="primary" @click="addToLeft" :disabled="selectedRows.length === 0">
            <i class="el-icon-arrow-left"></i>
          </el-button>
        </div>
        <div class="right-panel">
          <div class="panel-label">已选组织机构：{{ tableData.length }}</div>
          <elm-vxe-table
            ref="table"
            border
            :columns="columns"
            :data="tableData"
            :highlight-current-row="false"
            :showPagination="false"
            :height="488"
            show-summary
            :summary-method="getSummaries"
            @selection-change="handleSelectionChange"
            v-loading="tableLoading"
          />
        </div>
      </div>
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
  import { FIELD_LIST_ALLOC } from '../constant/fields';
  import api from '../service/api';
  import { getFundsTreeList } from '../service/interactors';
  import { deepClone, arrayToTree } from '@/utils/util';

  export default {
    name: 'DialogAlloc',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      const props = {
        label: 'name',
        value: 'id',
        children: 'children',
      };
      return {
        props,
        columns: [
          {
            type: 'selection',
            width: '40px',
          },
          {
            label: '组织机构',
            prop: props.label,
            minWidth: 80,
            showOverflowTooltip: true,
          },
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
          {
            label: '手续费/抹零',
            minWidth: 100,
            prop: 'orderFee',
            showOverflowTooltip: true,
            render: (h, { row }) => (
              <el-input
                v-model={row.orderFee}
                v-inputLimit={{ limit: 2, type: '+', min: 0 }}
                onChange={() => this.handleEvent('orderFee')}
              ></el-input>
            ),
          },
          {
            label: '费用类别',
            prop: 'subjcode',
            minWidth: 80,
            fixed: 'right',
            render: (h, { row, column }) => {
              return (
                <el-cascader
                  style="width: 100%"
                  v-model={row[column.property]}
                  filterable
                  placeholder="请选择费用类别"
                  options={
                    arrayToTree(this.listTypeInfo.subjectList, 'subjcode', 'psubjcode').find(
                      (item) => item.subjcode === (this.updateRow.fundTranType === 'OUT' ? '2' : '1')
                    )?.children ?? []
                  }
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
                ></el-cascader>
              );
            },
          },
        ],
        tableData: [],
        selectedRows: [],
        form: {},
        formData: {
          ref: null,
          rules: {},
          fieldList: FIELD_LIST_ALLOC,
        },
        loading: false,
        dialogShow: true,
        listTypeInfo: { deptList: [], subjectList: [] },
        calcLoading: false,
        tableLoading: false,
        checkedKeys: [],
        treeData: [],
        searchValue: '',
        checkIncludeAllChildren: false,
      };
    },
    async created() {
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
      this.listTypeInfo.subjectList = await this.getSelectData({
        apiName: 'subjectList',
        params: {},
        keepRest: true,
        format: false,
      });
    },
    computed: {},
    watch: {},
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async getSelect() {
        this.listTypeInfo.deptList = await getFundsTreeList();
        this.filterTreeData();
      },
      filterTreeData(checkedKeys = []) {
        const data = deepClone(this.listTypeInfo.deptList);
        const tableData = [];

        const filterData = (list) => {
          const res = [];
          list.forEach((item) => {
            if (checkedKeys.indexOf(item[this.props.value]) === -1) {
              res.push(item);
            } else {
              const tableItem = this.tableData.find((row) => row[this.props.value] === item[this.props.value]);
              tableData.push({
                ...item,
                orderFee: tableItem?.orderFee ?? '',
                tranAmount: tableItem?.tranAmount ?? '',
              });
            }

            if (item[this.props.children] && item[this.props.children].length > 0) {
              const result = filterData(item[this.props.children]);
              if (result.length > 0) {
                item[this.props.children] = result;
                const find = res.find((i) => i[this.props.value] === item[this.props.value]);

                // res 中没有找到 item，需将 item 加入 res。
                // 避免当选中子元素，父元素未选中的时候出现问题
                if (find === undefined) {
                  res.push(item);
                }
              } else {
                item[this.props.children] = [];
              }
            }
          });
          return res;
        };

        const result = filterData(data);
        this.treeData = result;
        this.tableData = tableData;
        this.checkedKeys = [];
        this.selectedRows = [];
        this.calcAmount('rows');
      },
      handleSearch(value) {
        this.$refs.tree.filter(value);
      },
      filterNode(value, data) {
        if (!value) return true;
        return data[this.props.label].indexOf(value) !== -1;
      },
      handleCheck(cur, checkedInfo) {
        const { checkedKeys /* , halfCheckedKeys */ } = checkedInfo;
        this.checkedKeys = [...checkedKeys /* , ...halfCheckedKeys */];
      },
      addToRight() {
        this.filterTreeData([...this.checkedKeys, ...this.tableData.map((row) => row[this.props.value])]);
        if (this.tableData.length === 1) {
          this.tableData[0].tranAmount = this.form.reTranAmount;
          this.calcAmount('tranAmount');
        }
      },
      addToLeft() {
        this.filterTreeData(this.tableData.filter((row) => !this.selectedRows.includes(row)).map((row) => row[this.props.value]));
      },
      calcAmount() {
        this.calcLoading = true;
        try {
          let tranAmount = this.Big(0);
          this.tableData.forEach((i) => {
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
          if (['tranAmount', 'orderFee'].includes(column.property)) {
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
          case 'orderFee':
            this.calcAmount('orderFee');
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
            let message = '';

            for (let i = 0; i < this.tableData.length; i++) {
              const row = this.tableData[i];
              if (this.Big(row.tranAmount || 0).lte(0)) {
                message = `${row[this.props.label]}平账金额必须大于0`;
                break;
              }
              if (this.Big(row.tranAmount || 0).lt(row.orderFee || 0)) {
                message = `${row[this.props.label]}手续费不能大于平账金额`;
                break;
              }
              if (this.updateRow.fundTranType === 'OUT' && !row.subjcode) {
                message = '请选择费用类别';
                break;
              }
            }
            if (message) {
              this.$message.warning(message);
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
                    allocProjects: this.tableData.map((item) => ({
                      orderFee: item.orderFee || 0,
                      projectId: item[this.props.value],
                      projectName: item[this.props.label],
                      tranAmount: item.tranAmount || 0,
                      subjcode: item.subjcode,
                      subjname: item.subjname,
                    })),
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
    .el-transfer {
      display: flex;
      margin-bottom: 20px;
      padding-bottom: 20px;
      border-bottom: 1px solid #eeeeee;
      .left-panel {
        width: 400px;
        .el-tree {
          height: 386px;
          overflow: auto;
        }
      }
      .panel-label {
        color: #666666;
        line-height: 32px;

        display: flex;
        align-items: center;
        justify-content: space-between;

        .el-checkbox {
          font-weight: 400;
        }
      }
      .panel-content {
        border-radius: 4px;
        border: 1px solid #eeeeee;
        .panel-content__header {
          background: #f4f4f4;
          border-bottom: 1px solid #eeeeee;
          font-weight: 500;
          height: 48px;
          line-height: 48px;
          padding: 0 9px;
          font-size: 14px;
          color: #333333;
        }
        .panel-content__search {
          padding: 10px;
        }
      }
      .right-panel {
        flex: 1;
      }
      .el-transfer__buttons {
        padding: 0 15px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        row-gap: 18px;
        .el-button {
          width: 56px;
          height: 40px;
          line-height: 40px;
          padding: 0;
          margin-left: 0;
        }
      }
    }
  }
</style>
