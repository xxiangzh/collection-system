<template>
  <el-dialog
    title="新增零星收款"
    @close="handleClick('cancel')"
    lock-scroll
    top="5vh"
    class="normal-dialog new-dialog"
    :visible.sync="dialogVisible"
    width="1220px"
  >
    <div class="sporadic-create">
      <div class="sporadic-create-title">物业项目：{{ projectName }} </div>
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :list-type-info="listTypeInfo"
        :rules="formData.rules"
      >
        <template v-slot:form-customerName>
          <div v-if="formData.data.customerName"
            >{{ formData.data.customerName }}
            <i
              class="el-icon-edit-outline"
              style="color: #2d73da; font-size: 16px; cursor: pointer"
              @click="customerVisible = true"
            ></i
          ></div>
          <div v-else><el-button type="primary" @click="customerVisible = true"> + 选择客户 </el-button></div>
        </template>
        <template v-slot:form-details>
          <el-button class="sporadic-way" type="primary" @click="addVisible = true"> + 选择方案 </el-button>
          <elm-table
            border
            empty-text="请先选择计价方案！"
            :columns="columns"
            :data="tableData"
            :queryParams="GLOBAL.queryField"
            :highlight-current-row="false"
            :show-pagination="false"
            max-height="320px"
          />
        </template>
        <template v-slot:form-payChannel>
          <el-select v-model="formData.data.payChannel" style="width: 240px">
            <el-option
              v-for="{ label, value, permission } in listTypeInfo.payChannelList"
              :label="label"
              :value="value"
              :key="value"
              v-permission="permission"
            />
          </el-select>
        </template>
      </elm-form>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" v-preventReClick @click="handleClick('save')">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
    <dialog-sporadic-add v-if="addVisible" v-model="addVisible" @selectRow="handleSelectRow"></dialog-sporadic-add>
    <dialog-customer v-if="customerVisible" v-model="customerVisible" @selectRow="handleSelectCustomer"></dialog-customer>
    <dialog-pay
      v-if="dialogPayData.show"
      v-model="dialogPayData.show"
      :update-row="dialogPayData"
      @pay="handleCashPay"
    ></dialog-pay>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapState, mapActions } from 'vuex';
  import { ownerMobileUrl } from '@/configs/baseUrl';
  import ElmPopover from '@/components/Elm-popover/index.vue';
  import { useProject } from '@/hooks/event/useProject';
  import DialogSporadicAdd from './DialogSporadicAdd.vue';
  import { FIELD_DIALOG_LIST } from '../constant/searchFields';
  import DialogCustomer from './DialogCustomer.vue';
  import DialogPay from './DialogPay.vue';
  import { createSporadicCollect, setPay } from '../service/interactors';

  export default {
    name: 'DialogNew',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    components: {
      DialogSporadicAdd,
      DialogCustomer,
      DialogPay,
    },
    data() {
      return {
        dialogVisible: true,
        addVisible: false,
        customerVisible: false,
        dialogPayData: {
          show: false,
        },
        listTypeInfo: {
          payChannelList: [
            { label: '二维码', value: 'PAY_PING_PLUS_PLUS', permission: 'CodeScanningCollection' },
            { label: '现金', value: 'CASH_MONEY', permission: 'CashCollectionButton' },
            { label: '转账', value: 'TRANSFER', permission: 'CashCollectionButton' },
            { label: '移动支付', value: 'TIANDING_PAY', permission: 'CashCollectionButton' },
            { label: '余额支付', value: 'TIANDING_BALANCE', permission: 'CashCollectionButton' },
            { label: '田丁代付', value: 'TIANDING_PAYEE', permission: 'CashCollectionButton' },
            { label: 'POS机-微信', value: 'POS_WECHAT', permission: 'CashCollectionButton' },
            { label: 'POS机-支付宝', value: 'POS_ALIPAY', permission: 'CashCollectionButton' },
            { label: 'POS机-刷卡', value: 'POS_SCAN', permission: 'CashCollectionButton' },
          ],
        },
        formData: {
          ref: null,
          data: {
            customerName: '',
            customerId: '', // 客户id
            customerType: '', // 客户类型
            chargeObjectType: '',
            chargeObjectId: '', // 计费对象ID
            chargeObjectName: '', // 计费对象名称
            payChannel: '', // 支付方式
            projectId: useProject().projectId,
            details: undefined,
            chargeAmount: 0, // 收款总金额
          },
          rules: {},
          fieldList: FIELD_DIALOG_LIST,
        },
        projectName: '',
        resource: '扫码支付',
        columns: [
          {
            label: '序号',
            width: 50,
            type: 'index',
            fixed: 'left',
          },
          {
            label: '计价方案',
            render: (h, { row }) => {
              return <span>{row.name || '-'}</span>;
            },
            showOverflowTooltip: true,
          },
          {
            label: '收费类别',
            render: (h, { row }) => {
              return <span>{row.categoryName || '-'}</span>;
            },
            showOverflowTooltip: true,
          },
          {
            label: '收费项',
            render: (h, { row }) => {
              return <span>{row.productName || '-'}</span>;
            },
            showOverflowTooltip: true,
          },
          {
            label: '计价方式',
            render: (h, { row }) => {
              return <span>{row.valuationTypeText || '-'}</span>;
            },
            showOverflowTooltip: true,
          },
          {
            label: '单价',
            render: (h, { row }) => {
              if (row.valuationType === 'LADDER') {
                return (
                  <span>
                    {JSON.parse(row?.ladderPrice || '[]')
                      .map((item) => item.price)
                      .join(',') || '-'}
                  </span>
                );
              }
              return <span>{row.price || '-'}</span>;
            },
            showOverflowTooltip: true,
          },
          {
            label: '最低收费',
            render: (h, { row }) => {
              return <span>{row.minAmount || '-'}</span>;
            },
            showOverflowTooltip: true,
          },
          {
            label: '数量',
            width: 90,
            render: (h, { row }) => {
              return (
                <span title={row.quantity}>
                  <el-InputNumber
                    style={'width: 67px;'}
                    min={0}
                    controls={false}
                    v-model={row.quantity}
                    on-blur={() => this.changeQty(row)}
                  ></el-InputNumber>
                </span>
              );
            },
          },
          {
            label: '参考金额',
            render: (h, { row }) => {
              return <span>{row.referenceAmount || '-'}</span>;
            },
          },
          {
            label: '实收金额',
            minWidth: 135,
            render: (h, { row }) => {
              return (
                <span>
                  <el-InputNumber
                    disabled
                    style={'width: 100%'}
                    min={0}
                    precision={2}
                    controls={false}
                    v-model={row.amount}
                    on-blur={() => this.changeAmount(row)}
                  ></el-InputNumber>
                </span>
              );
            },
            showOverflowTooltip: true,
          },
          {
            label: '备注',
            width: 115,
            render: (h, { row }) => {
              return (
                <span title={row.remark}>
                  <el-input v-model={row.remark}></el-input>
                </span>
              );
            },
            showOverflowTooltip: true,
          },
          {
            label: '操作',
            render: (h, { row, $index }) => {
              return (
                <div>
                  <ElmPopover message="确认删除该行？" uniqueId={$index} on-confirm={() => this.handleDelete(row)} />
                </div>
                // <i
                //   class="el-icon-error"
                //   style={{ color: 'red', 'font-size': '20px', cursor: 'pointer' }}
                //   on-click={() => this.handleDelete(row)}
                // ></i>
              );
            },
            showOverflowTooltip: true,
          },
        ],
        tableData: [],
      };
    },
    computed: {
      ...mapState('user', ['userData']),
    },
    mounted() {
      this.init();
    },
    methods: {
      // ...mapActions('updates', {
      //   handleUpdate: 'updateData',
      // }),
      ...mapActions('table', ['getTableData']),
      init() {
        this.projectName = useProject().projectName;
      },

      // 添加过来的数据
      handleSelectRow(rows) {
        this.formData.data.chargeAmount = 0;
        const mapRows = rows.map((el, index) => {
          return {
            ...el,
            index: index + 1,
            amount: 0,
            remark: '',
            quantity: 0,
            referenceAmount: 0,
          };
        });
        const list = [...this.tableData, ...mapRows];
        const obj = {};
        // 避免重复添加数据
        this.tableData = list.reduce((pre, cur) => {
          console.log(obj[cur.id], 'obj[cur.id]');
          obj[cur.id] ? '' : (obj[cur.id] = true && pre.push(cur));
          return pre;
        }, []);
        this.changeAmount();
        // this.tableData = this.tableData.map((el, index) => {
        //   return {
        //     ...el,
        //     index: index + 1,
        //     amount: 0,
        //     remark: '',
        //     quantity: 0,
        //     referenceAmount: 0,
        //   };
        // });
      },
      handleDelete(row) {
        this.removeByValue(this.tableData, 'id', row.id);
        this.changeAmount();
      },

      // 根据指定属性删除数组中对象
      removeByValue(arr, attr, value) {
        let index = 0;
        for (const i in arr) {
          if (arr[i][attr] === value) {
            index = i;
            break;
          }
        }
        arr.splice(index, 1);
      },

      // 添加客户
      handleSelectCustomer(row) {
        this.formData.data = {
          ...this.formData.data,
          customerName: row.customerName,
          customerId: row.customerId,
          chargeObjectType: row.type,
          chargeObjectId: row.id,
          chargeObjectName: row.fullName,
        };
        if (this.formData.data.chargeObjectId) {
          // 去除警告提示
          this.formData.ref.clearValidate();
        }
      },

      // 修改金额时
      changeAmount() {
        let total = 0;
        this.tableData.forEach((el) => {
          total += el.amount * 1;
        });
        this.formData.data.chargeAmount = total;
      },

      // 修改数量时
      changeQty(row) {
        this.tableData.map((el) => {
          if (row.id === el.id) {
            if (row.valuationType === 'LADDER') {
              // el.amount = row.quantity * row.price;
              const ladderPrice = JSON.parse(row?.ladderPrice || '[]');
              // const ladderPrice = [
              //   { start: 0, price: 100 },
              //   { start: 3, price: 200 },
              //   { start: 7, price: 300 },
              // ];
              let qty = row.quantity;
              el.amount = ladderPrice.reduceRight((pre, cur) => {
                if (qty >= cur.start) {
                  const price = pre + (qty - cur.start) * cur.price;
                  qty = cur.start;
                  return price;
                }
                return pre;
              }, 0);
            } else {
              el.referenceAmount = (el.price * el.quantity).toFixed(2);
              el.amount = el.referenceAmount;
            }
          }
          return el;
        });
        this.changeAmount();
      },

      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'cancel':
            this.formData.ref.resetFields();
            this.$emit('input', false);
            break;
          case 'save':
            this.formData.ref.validate(async (valid) => {
              let flag = false;
              flag = this.tableData.every((el) => {
                if (el.amount === '' || el.amount <= 0) {
                  this.$message.warning('请正确填写实收金额');
                  return false;
                }
                if (el.quantity === '' || el.quantity <= 0) {
                  this.$message.warning('请正确填写实收数量');
                  return false;
                }
                if (el.amount < el.minAmount) {
                  this.$message.warning('实收金额不能小于最低收费');
                  return false;
                }
                // if ((el.floatUpLimit || `${el.floatUpLimit}` === '0') && el.amount * 1 > el.floatUpLimit * 1) {
                if (el.floatUpLimit && el.amount * 1 > el.floatUpLimit * 1) {
                  this.$message.warning(`实收金额应小于浮动上限${el.floatUpLimit}`);
                  return false;
                }
                // if ((el.floatLowLimit || `${el.floatLowLimit}` === '0') && el.amount * 1 < el.floatLowLimit * 1) {
                if (el.floatLowLimit && el.amount * 1 < el.floatLowLimit * 1) {
                  this.$message.warning(`实收金额应大于浮动下限${el.floatLowLimit}`);
                  return false;
                }
                return true;
              });
              if (this.tableData.length === 0) {
                this.$message.warning('请选择计价方案');
                return false;
              }
              if (valid && flag) {
                this.handlePay();
              }
            });
            break;
          default:
            break;
        }
      },

      // 支付并获取支付参数
      async savePay(chargeChannel) {
        const details = this.tableData.map((el) => {
          return {
            amount: el.amount * 1,
            quantity: el.quantity * 1,
            remark: el.remark,
            productId: el.productId,
            productRuleId: el.productRuleId,
          };
        });
        const requestParam = await createSporadicCollect({
          ...this.formData.data,
          details,
          payeeUser: this.userData?.userName,
          chargeEmployeeId: this.userData?.employeeId,
          chargeChannel,
        });
        return requestParam;
      },

      // 支付
      async handlePay() {
        // 二维码支付
        if (this.formData.data.payChannel === 'PAY_PING_PLUS_PLUS') {
          const requestParam = await this.savePay('WEB_2D_CODE');
          const { serialNo } = requestParam?.accountPayRequestParam?.payRequestParam || {};
          const patTitle = '零星收费支付';
          const payData = {
            projectName: this.projectName,
            customerName: this.formData.data.customerName,
            chargeObjectName: this.formData.data.chargeObjectName,
            chargeAmount: this.formData.data.chargeAmount,
            payChannel: this.formData.data.payChannel,
            serialNo,
            qrCode: `${ownerMobileUrl()}#/paying?paySerialNo=${serialNo}&projectId=${
              this.formData.data.projectId
            }&payTitle=${patTitle}`,
          };
          // 存储支付参数-移动端使用
          // 操作人
          requestParam.accountPayRequestParam.payRequestParam.payeeUser = this.userData.userName;
          requestParam.accountPayRequestParam.payRequestParam.chargeEmployeeId = this.userData.employeeId;
          await setPay({
            paySerialNo: serialNo,
            payingContext: {
              curProjectInfo: {
                projectName: this.projectName,
                chargeObjectName: this.formData.data.chargeObjectName,
                ownerName: this.formData.data.customerName,
              },
              requestParam,
              chargeType: '零星收款',
              chargeChannel: 'WEB_2D_CODE',
            },
          });
          this.dialogPayData = {
            show: true,
            ...payData,
          };
        } else {
          const payData = {
            projectName: this.projectName,
            customerName: this.formData.data.customerName,
            chargeObjectName: this.formData.data.chargeObjectName,
            chargeAmount: this.formData.data.chargeAmount,
            payChannel: this.formData.data.payChannel,
          };
          this.dialogPayData = {
            show: true,
            ...payData,
          };
        }
      },

      async handleCashPay() {
        await this.savePay('WEB');
        this.$message.success('支付成功');
        this.getTableData();
        this.dialogVisible = false;
      },
    },
  };
</script>

<style lang="scss" scoped>
  .sporadic-create {
    &-title {
      font-size: 16px;
      color: #1b355a;
      font-weight: 600;
      margin-left: 48px;
      margin-bottom: 15px;
    }
    .el-icon-error {
      color: red;
    }
    .sporadic-way {
      margin-bottom: 20px;
    }
  }
  .new-dialog {
    ::v-deep .el-dialog__body {
      padding: 25px 40px 4px 25px;
    }
  }
</style>
