<template>
  <el-dialog
    :title="dialogTitle"
    class="normal-dialog"
    lock-scroll
    :visible.sync="dialogVisible"
    width="820px"
    @close="handleClick('cancel')"
  >
    <div class="sporadic-create">
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :list-type-info="listTypeInfo"
        :rules="formData.rules"
        label-width="150px"
        @handleEvent="handleEvent"
      >
        <template v-slot:form-jobTime>
          <el-time-picker v-model="formData.data.jobTime" format="HH:mm" value-format="HH:mm" placeholder="请选择时间" disabled>
          </el-time-picker>
        </template>
        <template v-slot:form-table>
          <el-button class="pay-set" type="primary" @click="handleAdd">添加</el-button>
          <el-form ref="tableForm" :model="tableForm" v-show="tableForm.data.length">
            <elm-table border :columns="tableForm.columns" :data="tableForm.data" max-height="340px" />
          </el-form>
        </template>
      </elm-form>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" v-preventReClick @click="handleClick('save')">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { payChannelList } from '@/enums/commonEnum';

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
        return this.updateRow?.isEdit ? '修改' : `新建`;
      },
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          manufacturerList: [],
          paywayList: [],
          payingChannelList: payChannelList,
        },
        formData: {
          ref: null,
          data: {
            interfaceManufacturerCode: '',
            jobTime: '8:00',
          },
          rules: {},
          fieldList: {
            interfaceManufacturerCode: {
              label: '接口厂商',
              value: 'interfaceManufacturerCode',
              type: 'select',
              list: 'manufacturerList',
              required: true,
              event: 'selectManufacturer',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            jobTime: {
              label: '对账每天执行时间',
              value: 'jobTime',
              type: 'slot',
              required: true,
              show: false,
            },
            interfaceName: {
              label: '接口名称',
              value: 'interfaceName',
              type: 'input',
              required: true,
              el: {
                clearable: true,
              },
            },
            table: {
              label: '提现付款账户设置:',
              value: 'table',
              type: 'slot',
            },
          },
        },
        tableForm: {
          data: [],
          rules: {
            paymentAccountName: [{ required: true, message: '请输入付款方户名' }],
            payWay: [{ required: true, message: '请选择付款方式' }],
            payChannel: [{ required: true, message: '请选择支付渠道' }],
          },
          columns: [
            {
              label: '付款方户名',
              prop: 'paymentAccountName',
              render: (h, { $index, row, column }) => {
                return (
                  <el-form-item prop={`data.${$index}.${column.property}`} rules={this.tableForm.rules[column.property]}>
                    <el-input
                      disabled={this.isDetail}
                      type="text"
                      v-model={row[column.property]}
                      placeholder="请输入付款方户名"
                    />
                  </el-form-item>
                );
              },
              renderHeader: () => {
                return (
                  <div>
                    <span style="color: red">* </span>
                    <span>付款方户名</span>
                  </div>
                );
              },
            },
            {
              label: '付款方式',
              prop: 'payWay',
              render: (h, { $index, row, column }) => {
                return (
                  <el-form-item prop={`data.${$index}.${column.property}`} rules={this.tableForm.rules[column.property]}>
                    <el-select
                      style="width: 100%"
                      v-model={row[column.property]}
                      filterable
                      disabled={this.isDetail}
                      placeholder="请选择付款方式"
                    >
                      {Object.values(this.listTypeInfo.paywayList || []).map((item) => (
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
                    <span>付款方式</span>
                  </div>
                );
              },
            },
            {
              label: '支付渠道',
              prop: 'payChannel',
              render: (h, { $index, row, column }) => {
                return (
                  <el-form-item prop={`data.${$index}.${column.property}`} rules={this.tableForm.rules[column.property]}>
                    <el-select
                      style="width: 100%"
                      v-model={row[column.property]}
                      filterable
                      disabled={this.isDetail}
                      placeholder="请选择支付渠道"
                    >
                      {Object.values(this.listTypeInfo.payingChannelList || []).map((item) => (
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
                    <span>支付渠道</span>
                  </div>
                );
              },
            },
            {
              label: '操作',
              prop: 'handle',
              width: 50,
              render: (h, { $index }) => {
                return (
                  <i
                    class="el-icon-remove icon-class"
                    style="color: #FF0909;font-size: 22px;cursor: pointer"
                    size="18"
                    onClick={() => {
                      this.tableForm.data.splice($index, 1);
                    }}
                  />
                );
              },
            },
          ],
        },
      };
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
        const [manufacturerList, paywayList] = await Promise.all([
          this.getSelectData({
            apiName: 'manufacturerList',
            alias: { label: 'text', value: 'code' },
          }),
          this.getSelectData({
            apiName: 'paywayList',
            alias: { label: 'name', value: 'code' },
          }),
        ]);
        this.listTypeInfo = { ...this.listTypeInfo, manufacturerList, paywayList };
        if (this.updateRow?.isEdit) {
          const { id, interfaceManufacturerCode, interfaceManufacturer, jobTime, interfaceName, accountList } = this.updateRow;
          this.formData.data = { id, interfaceManufacturerCode, interfaceManufacturer, jobTime, interfaceName };
          this.tableForm.data = accountList ?? [];
          this.handleEvent('selectManufacturer', this.formData.data.interfaceManufacturerCode);
        }
      },
      handleEvent(ev, val) {
        switch (ev) {
          case 'selectManufacturer':
            this.formData.fieldList.jobTime.show = val !== 'HAND';
            break;
          default:
            break;
        }
      },
      handleAdd() {
        this.tableForm.data.push({});
        this.$nextTick(() => {
          const ele = this.$el.querySelector('.el-table__body-wrapper');
          ele.scrollTop = ele.scrollHeight - ele.offsetHeight;
        });
      },
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                this.$refs.tableForm.validate(async (v) => {
                  if (v) {
                    const params = {
                      ...this.formData.data,
                      accountList: this.tableForm.data,
                    };
                    if (this.updateRow?.isEdit) {
                      await this.handleUpdate({ params });
                    } else {
                      await this.handleSave({ params });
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
<style lang="scss" scoped>
  .pay-set {
    margin-bottom: 20px;
  }
</style>
