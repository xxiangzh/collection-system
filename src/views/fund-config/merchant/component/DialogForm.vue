<template>
  <el-dialog
    :title="dialogTitle"
    class="normal-dialog"
    lock-scroll
    :visible.sync="dialogVisible"
    width="1000px"
    @close="handleClick('cancel')"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :list-type-info="listTypeInfo"
      :rules="formData.rules"
      label-width="130px"
      :disabled="isDetail"
      @handleEvent="handleEvent"
    >
      <template v-slot:form-table>
        <el-form ref="tableForm" :model="tableForm" v-show="tableForm.data.length" :disabled="isDetail">
          <elm-table border :columns="tableForm.columns" :data="tableForm.data" max-height="450px" />
        </el-form>
      </template>
    </elm-form>
    <span slot="footer" class="dialog-footer" v-if="!isDetail">
      <el-button type="primary" v-preventReClick @click="handleClick('save')">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import Api from '@/views/fund-serial/fund-serial-list/service/api';
  import { getFundsTreeList } from '@/views/fund-serial/fund-serial-list/service/interactors';
  import { arrayToTree } from '@/utils/util.js';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    computed: {
      dialogTitle() {
        return this.updateRow?.isEdit ? '修改' : this.updateRow?.isDetail ? '详情' : `新建`;
      },
      isDetail() {
        return this.updateRow && this.updateRow.isDetail;
      },
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          deptList: [],
          accountNoList: {},
          fundTranTypeList: [
            { label: '收入', value: 'IN' },
            { label: '支出', value: 'OUT' },
          ],
          subjectList: [],
        },
        formData: {
          ref: null,
          data: {},
          rules: {},
          fieldList: {
            projectId: {
              label: '平账组织机构',
              value: 'projectId',
              type: 'tree-select',
              list: 'deptList',
              className: 'select-organiza',
              event: 'deptChange',
              required: true,
              el: {
                clearable: true,
                filterable: true,
                disabled: true,
              },
              defaultProps: {
                label: 'name',
                value: 'id',
              },
              disabled: !!this.updateRow,
            },
            accountNo: {
              label: '本方开户行账户',
              value: 'accountNo',
              type: 'select',
              list: 'accountNoList',
              required: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                filterable: true,
                'popper-class': 'account-no-select-popper',
              },
            },
            table: {
              label: '',
              value: 'table',
              type: 'slot',
            },
          },
        },
        tableForm: {
          data: [{}],
          rules: {
            fundTranType: [{ required: true, message: '请选择交易类型' }],
            oppAccountName: [{ required: true, message: '请输入对方账户名称' }],
            subjcode: [{ required: true, message: '请选择费用类别' }],
          },
          columns: [
            {
              label: '交易类型',
              prop: 'fundTranType',
              render: (h, { $index, row, column }) => {
                return (
                  <el-form-item prop={`data.${$index}.${column.property}`} rules={this.tableForm.rules[column.property]}>
                    <el-select
                      style="width: 100%"
                      v-model={row[column.property]}
                      filterable
                      placeholder="请选择交易类型"
                      onChange={() => {
                        this.$set(row, 'subjcode', '');
                        this.$set(row, 'subjname', '');
                      }}
                    >
                      {this.listTypeInfo.fundTranTypeList.map((item) => (
                        <el-option label={item.label} value={item.value} />
                      ))}
                    </el-select>
                  </el-form-item>
                );
              },
              renderHeader: () => {
                return (
                  <div>
                    <span style="color: red">* </span>
                    <span>交易类型</span>
                  </div>
                );
              },
            },
            {
              label: '对方账户名称',
              prop: 'oppAccountName',
              render: (h, { $index, row, column }) => {
                return (
                  <el-form-item prop={`data.${$index}.${column.property}`} rules={this.tableForm.rules[column.property]}>
                    <el-input type="text" v-model={row[column.property]} max-length={100} placeholder="请输入对方账户名称" />
                  </el-form-item>
                );
              },
              renderHeader: () => {
                return (
                  <div>
                    <span style="color: red">* </span>
                    <span>对方账户名称</span>
                  </div>
                );
              },
            },
            {
              label: '对方账号',
              prop: 'oppAccountNo',
              render: (h, { $index, row, column }) => {
                return (
                  <el-form-item prop={`data.${$index}.${column.property}`}>
                    <el-input type="text" v-model={row[column.property]} max-length={100} placeholder="请输入对方账号" />
                  </el-form-item>
                );
              },
            },
            {
              label: '费用类别',
              prop: 'subjcode',
              render: (h, { $index, row, column }) => {
                return row.fundTranType === 'OUT' ? (
                  <el-form-item prop={`data.${$index}.${column.property}`} rules={this.tableForm.rules[column.property]}>
                    <el-cascader
                      style="width: 100%"
                      v-model={row[column.property]}
                      filterable
                      placeholder="请选择费用类别"
                      options={
                        arrayToTree(this.listTypeInfo.subjectList, 'subjcode', 'psubjcode').find((item) => item.subjcode === '2')
                          ?.children ?? []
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
                  </el-form-item>
                ) : (
                  <span></span>
                );
              },
              renderHeader: () => {
                return (
                  <div>
                    <span style="color: red">* </span>
                    <span>费用类别</span>
                  </div>
                );
              },
            },
            {
              label: '操作',
              prop: 'handle',
              width: 80,
              render: (h, { $index }) => {
                return (
                  <div class="add-minus" v-show={!this.updateRow}>
                    {($index !== this.tableForm.data.length - 1 || $index > 0) && (
                      <i
                        class="el-icon-remove icon-class"
                        style="color: #FF0909;font-size: 22px;cursor: pointer"
                        onClick={() => {
                          this.tableForm.data.splice($index, 1);
                        }}
                      />
                    )}
                    {$index + 1 === this.tableForm.data.length && (
                      <i
                        class="el-icon-circle-plus icon-class"
                        style="color: #27AFEA;font-size: 22px;cursor: pointer;margin-left: 10px"
                        onClick={() => this.tableForm.data.push({})}
                      />
                    )}
                  </div>
                );
              },
            },
          ],
        },
      };
    },
    async created() {
      this.listTypeInfo.subjectList = await this.getSelectData({
        apiName: 'subjectList',
        params: {},
        keepRest: true,
        format: false,
      });
    },
    async mounted() {
      this.init();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      async init() {
        this.formData.fieldList.projectId.el.disabled = !!this.updateRow;
        if (this.updateRow) {
          const { id, projectId, projectName, accountNo, fundTranType, oppAccountName, oppAccountNo, subjcode, subjname } =
            this.updateRow;
          this.formData.data = { id, projectId, projectName, accountNo };
          this.tableForm.data = [{ fundTranType, oppAccountName, oppAccountNo, subjcode, subjname }];
          this.listTypeInfo.deptList = [{ id: projectId, name: projectName }];
          await this.handleEvent('deptChange', projectId);
        } else {
          this.listTypeInfo.deptList = await getFundsTreeList();
          const flatDeptList = [];
          const flatItem = (arr = []) => {
            arr.forEach((item) => {
              flatDeptList.push(item);
              flatItem(item.children);
            });
          };
          flatItem(this.listTypeInfo.deptList);
          this.listTypeInfo.flatDeptList = flatDeptList;
        }
      },
      async handleEvent(ev, val) {
        switch (ev) {
          case 'deptChange':
            this.getAccountNoList(val);
            break;
          default:
            break;
        }
      },
      async getAccountNoList(deptId) {
        const { data } = deptId
          ? await Api.baseApi(
              {
                projectIds: [deptId],
              },
              'bankInfoList'
            )
          : { data: [] };
        this.listTypeInfo.accountNoList = data.reduce((acc, i) => {
          acc[i.bankNo] = {
            label: `${i.name} ${i.bankNo}`,
            value: i.bankNo,
            name: i.name,
          };
          return acc;
        }, {});
        if (this.updateRow && !(this.updateRow.accountNo in this.listTypeInfo.accountNoList)) {
          const { accountNo, accountName } = this.updateRow;
          this.listTypeInfo.accountNoList[accountNo] = {
            label: `${accountName} ${accountNo}`,
            value: accountNo,
            name: accountName,
          };
        }
      },
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                this.$refs.tableForm.validate(async (v) => {
                  if (v) {
                    const { id, projectId, projectName, accountNo } = this.formData.data;
                    const params = {
                      id,
                      projectId,
                      accountNo,
                      accountName: this.listTypeInfo.accountNoList[accountNo].name,
                      projectName: projectName ?? this.listTypeInfo.flatDeptList?.find((i) => i.id === projectId)?.name,
                    };
                    if (this.updateRow?.isEdit) {
                      await this.handleUpdate({
                        params: { ...params, ...this.tableForm.data[0] },
                      });
                    } else {
                      await this.handleSave({
                        params: { ...params, oppList: this.tableForm.data },
                      });
                    }
                    this.$emit('input', false);
                  }
                });
              }
            });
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
<style lang="scss" scoped></style>
