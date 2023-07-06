<template>
  <el-dialog
    :title="dialogTitle"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="1062px"
    append-to-body
    top="30px"
  >
    <div class="descript">
      物业项目:<span> {{ updateRow.projectName }}</span> | 金额:<span> {{ updateRow.residueAmount }}</span>
    </div>

    <el-form :inline="true" :model="form" label-width="100px" ref="ruleForm" class="elm-form">
      <div v-for="(i, index) in form.columns" :key="index">
        <div class="operate">
          <div>
            <span class="operate-title">开票{{ index + 1 }} | </span>
            <el-form-item
              label="开票金额:"
              :prop="`columns.${index}.amount`"
              class="operate-amount"
              :rules="[
                {
                  required: true,
                  message: '请输入开票金额',
                  trigger: 'blur',
                },
                {
                  validator: validator,
                  trigger: 'blur',
                },
              ]"
            >
              <el-input-number
                size="mini"
                :controls="false"
                v-model="i.amount"
                style="width: '100%'"
                placeholder="请输入开票金额"
                :precision="2"
                :max="updateRow.residueAmount"
                :min="0"
              ></el-input-number>
            </el-form-item>
          </div>
          <div>
            <el-button
              type="text"
              icon="el-icon-delete"
              style="color: #999999"
              v-if="index > 1"
              @click="handleRowClick('del', index)"
              >删除</el-button
            >
            <el-button
              type="text"
              icon="el-icon-plus"
              v-if="index > 0 && index === form.columns.length - 1"
              @click="handleRowClick('add')"
              >添加</el-button
            >
          </div>
        </div>
        <el-row>
          <el-col :span="8">
            <el-form-item
              label="发票类型"
              :prop="`columns.${index}.invoiceType`"
              :rules="{
                required: true,
                message: '请选择发票类型',
                trigger: 'change',
              }"
            >
              <el-select
                v-model="i.invoiceType"
                placeholder="请选择发票类型"
                @change="(val) => handleChange('invoiceType', val, i)"
              >
                <el-option
                  :label="item.label"
                  :value="item.value"
                  v-for="item in listTypeInfo.voucherList"
                  :key="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item
              label="客户名称"
              :prop="`columns.${index}.customerId`"
              :rules="{
                required: true,
                message: '请选择客户名称',
                trigger: 'change',
              }"
            >
              <el-select
                v-model="i.customerId"
                placeholder="请选择客户名称"
                @change="(val) => handleChange('customerId', val, i)"
              >
                <el-option :label="item.label" :value="item.value" v-for="item in i.customerList" :key="item.value"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="纳税人识别号" :prop="`columns.${index}.invoiceTaxIdNo`">
              <el-input v-model="i.invoiceTaxIdNo" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="开户银行" :prop="`columns.${index}.invoiceBankName`">
              <el-input v-model="i.invoiceBankName" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="开户行账号" :prop="`columns.${index}.invoiceBankAccountNo`">
              <el-input v-model="i.invoiceBankAccountNo" disabled></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="地址" :prop="`columns.${index}.address`">
              <el-input v-model="i.address" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="联系电话" :prop="`columns.${index}.mobile`">
              <el-input v-model="i.mobile" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="备注" :prop="`columns.${index}.remark`">
              <el-input v-model="i.remark" placeholder="请输入备注"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </div>
    </el-form>

    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick>开发票</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import Api from '../service/api';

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
        listTypeInfo: {
          voucherList: [],
          customerList: [],
        },
        customerForm: {
          mobile: '',
          address: '',
          invoiceTitle: '',
          invoiceTaxIdNo: '',
          invoiceBankName: '',
          invoiceBankAccountNo: '',
          invoiceBankAccountName: '',
          invoiceAddress: '',
          invoicePhone: '',
        },
        row: {
          amount: undefined,
          invoiceType: '',
          customerId: '',
          remark: '',
          customerList: [],
        },
        form: { columns: [] },
        validator: (rule, value, callback) => {
          if (value === 0) {
            callback(new Error('开票金额不能小于0'));
          } else {
            callback();
          }
        },
      };
    },
    computed: {
      dialogTitle() {
        return '分拆开票';
      },
    },
    async created() {
      this.row = { ...this.row, ...this.customerForm };
      this.form.columns = [{ ...this.row }, { ...this.row }];
      this.init();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        useDictionary('INVCTP').then((data) => {
          this.listTypeInfo.voucherList = data;
        });
        const { data: customerList } = await Api.coreApi(
          { id: this.updateRow.chargeObjectId, type: this.updateRow.chargeObjectType, projectId: this.updateRow.projectId },
          'customer-list'
        );
        this.listTypeInfo.customerList = customerList;
      },
      async handleChange(ev, val, row) {
        console.log(row);
        switch (ev) {
          case 'invoiceType':
            Object.keys(this.customerForm).forEach((i) => {
              row[i] = '';
            });
            row.customerList = this.listTypeInfo.customerList
              .filter((item) => item.invoiceType === val)
              .map((i) => ({
                ...i,
                value: i.id,
                label: i.name,
                customerType: i.type,
              }));
            break;
          case 'customerId':
            const selectI = row.customerList.find((i) => i.value === val);
            Object.keys(this.customerForm).forEach((i) => {
              row[i] = selectI[i];
            });

            row.customerName = selectI.label;
            row.customerType = selectI.customerType;
            break;
          default:
            break;
        }
      },
      handleRowClick(key, index) {
        switch (key) {
          case 'add':
            this.form.columns.push({ ...this.row });
            break;
          default:
            this.form.columns.splice(index, 1);
            break;
        }
      },
      handleClick(key) {
        switch (key) {
          case 'cancel':
            this.$emit('input', false);
            break;
          case 'save':
            this.$refs.ruleForm.validate(async (valid) => {
              if (valid) {
                const sum = this.form.columns.reduce((t, i) => t.add(i.amount), this.Big(0)).toNumber();
                if (sum > this.updateRow.residueAmount) {
                  this.$message.error(`拆分金额相加不可大于${this.updateRow.residueAmount}`);
                  return false;
                }

                const params = {
                  projectId: this.updateRow.projectId,
                  orderList: this.form.columns.map((i) => ({
                    head: {
                      customerId: i.customerId,
                      customerName: i.customerName,
                      customerType: i.customerType,
                      invoiceType: i.invoiceType,
                      invoiceTitle: i.invoiceTitle,
                      invoiceTaxIdNo: i.invoiceTaxIdNo,
                      invoiceBankName: i.invoiceBankName,
                      invoiceBankAccountNo: i.invoiceBankAccountNo,
                      invoiceBankAccountName: i.invoiceBankAccountName,
                      invoiceAddress: i.invoiceAddress,
                      invoicePhone: i.invoicePhone,
                      remark: i.remark,
                    },
                    itemList: [
                      {
                        ...this.updateRow,
                        amount: i.amount,
                      },
                    ],
                  })),
                };
                console.log(params);
                const { data } = await Api.baseApi(params, 'voucher-issue');
                window.open(data, '_blank');
                // Api.baseApi({}, 'kplogin').then((res) => {
                //   window.open(res.data, '_blank');
                // });
              }
            });
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style scoped lang="scss">
  .descript {
    margin-bottom: 20px;
    font-size: 18px;
    font-weight: bolder;
    color: $--color-text-primary;
    height: 20px;
    line-height: 20px;
    span {
      color: #2d73da;
    }
  }
  ::v-deep {
    .elm-form {
      .el-input,
      .el-select,
      .el-textarea {
        width: 200px;
      }
    }
    .el-input.is-disabled .el-input__inner {
      color: #606266;
    }
    .operate {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 15px;
      background: #f3f6fb;
      margin: 10px 0 20px 0;
      height: 48px;
      line-height: 48px;
      &-title {
        font-size: 15px;
        color: $--color-text-primary;
        font-weight: bolder;
      }
      &-amount {
        margin-bottom: 0px;
        .el-input__inner {
          background: #f3f6fb;
          border: 0px solid #dcdfe6;
          color: #2d73da;
          padding-left: 0px;
          font-size: 15px;
          margin-top: -1px;
          width: 120px;
        }
        .el-form-item__label {
          width: 90px !important;
          font-size: 15px;
          font-weight: bolder;
          color: $--color-text-primary;
        }
        .el-input-number--mini {
          line-height: 48px;
        }
        .el-form-item__error {
          top: 36%;
          left: 120px;
        }
      }
    }
  }
</style>
