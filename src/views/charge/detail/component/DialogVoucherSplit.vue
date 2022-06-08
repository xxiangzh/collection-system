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
              :prop="`columns.${index}.residueAmount`"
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
                v-model="i.residueAmount"
                style="width: '100%'"
                placeholder="请输入开票金额"
                :precision="2"
                :max="updateRow.residueAmount"
                :min="0"
              ></el-input-number>
            </el-form-item>
          </div>
          <div>
            <el-button type="text" icon="el-icon-delete" v-if="index > 1" @click="handleRowClick('del', index)">删除</el-button>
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
              :prop="`columns.${index}.user`"
              :rules="{
                required: true,
                message: '请选择发票类型',
                trigger: 'change',
              }"
            >
              <el-select v-model="i.user" placeholder="请选择发票类型" @change="() => handleChange('type', i)">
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
            <el-form-item label="客户名称" :prop="`columns.${index}.user`" required>
              <el-select
                v-model="i.user"
                placeholder="请选择客户名称"
                :rules="{
                  required: true,
                  message: '请选择客户名称',
                  trigger: 'change',
                }"
                @change="() => handleChange('customerName', i)"
              >
                <el-option
                  :label="item.label"
                  :value="item.value"
                  v-for="item in listTypeInfo.customerList"
                  :key="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="纳税人识别号" :prop="`columns.${index}.user`">
              <el-input v-model="i.user" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="开户银行" :prop="`columns.${index}.user`">
              <el-input v-model="i.user" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="开户行账号" :prop="`columns.${index}.user`">
              <el-input v-model="i.user" disabled></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="地址" :prop="`columns.${index}.user`">
              <el-input v-model="i.user" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="联系电话" :prop="`columns.${index}.user`">
              <el-input v-model="i.user" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="备注" :prop="`columns.${index}.user`">
              <el-input v-model="i.user" placeholder="请输入备注"></el-input>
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
  import Big from 'big.js';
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
        row: {
          residueAmount: '',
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
      this.form.columns = [{ ...this.row }, { ...this.row }];
      this.init();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        useDictionary('INVCTP').then((data) => {
          this.listTypeInfo.voucherList = data;
        });
      },
      handleChange(ev, val) {
        switch (ev) {
          case 'type':
            Api.baseApi({ invoiceType: val.type, serialNoList: [this.updateRow.serialNo] }, 'customer-list').then((res) => {
              this.listTypeInfo.customerList = res.data;
            });
            break;
          case 'customerName':
            Api.baseApi({ invoiceType: val.type, serialNoList: [this.updateRow.serialNo] }, 'customer-list').then(() => {
              // val.
            });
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
            this.$refs.ruleForm.validate((valid) => {
              if (valid) {
                const sum = this.form.columns.reduce((t, i) => t.add(i.residueAmount), Big(0)).toNumber();
                if (sum > this.updateRow.residueAmount) {
                  this.$message.error(`拆分金额相加不可大于${this.updateRow.residueAmount}`);
                  return false;
                }
                Api.baseApi({}, 'kplogin').then((res) => {
                  window.open(res.data, '_blank');
                });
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
    color: #1b355a;
    height: 20px;
    line-height: 20px;
    span {
      color: #2d73da;
    }
  }
  ::v-deep {
    .elm-form .el-form-item__content .el-input,
    .elm-form .el-form-item__content .el-select,
    .elm-form .el-form-item__content .el-textarea {
      width: 200px;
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
        color: #1b355a;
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
        }
        .el-form-item__label {
          width: 90px !important;
          font-size: 15px;
          font-weight: bolder;
          color: #1b355a;
        }
        .el-input-number--mini {
          line-height: 48px;
        }
      }
    }
  }
</style>
