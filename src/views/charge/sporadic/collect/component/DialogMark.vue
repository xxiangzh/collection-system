<template>
  <el-dialog
    title="修改备注"
    class="normal-dialog"
    lock-scroll
    :visible.sync="dialogVisible"
    width="650px"
    @close="handleClick('cancel')"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      label-width="80px"
      class="mark_ele"
      inline
    />
    <div class="dis_flex">
      <span>备注</span>
      <el-input type="textarea" v-model="form.remark" rows="1" :placeholder="this.$receiptDes.summary"></el-input>
    </div>
    <span slot="footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick>保 存</el-button>
      <el-button @click="handleClick('cancel')">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { formatTime } from '@/utils/util.js';
  import { handleMark } from '@/api/common';

  export default {
    props: {
      dialogData: {
        type: Object,
        default: null,
      },
    },
    created() {
      this.form = {
        ...this.dialogData,
        ...{
          closeMonth: formatTime(this.dialogData.closeMonth, '{y}-{m}'),
          businessMonth: formatTime(this.dialogData.chargeTime, '{y}-{m}'),
        },
      };
      for (const key in this.form) {
        if (this.form[key] === null || this.form[key] === '') {
          this.form[key] = '-';
        }
      }
      this.form.remark = '';
    },
    data() {
      return {
        dialogVisible: true,
        form: {
          remark: '',
        },
        formData: {
          ref: null,
          fieldList: [
            {
              label: '物业项目:',
              value: 'projectName',
              type: 'input',
            },
            {
              label: '计费对象:',
              value: 'chargeObjectName',
              type: 'input',
            },
            {
              label: '客户名称:',
              value: 'customerName',
              type: 'input',
            },
            {
              label: '手机号:',
              value: 'customerMobile',
              type: 'input',
            },
            {
              label: '实收金额:',
              value: 'amount',
              type: 'input',
            },
            {
              label: '未退金额:',
              value: 'refundAmount',
              type: 'input',
            },
            {
              label: '退款金额:',
              value: 'restAmount',
              type: 'input',
            },
            {
              label: '缴费入口:',
              value: 'chargeChannelText',
              type: 'input',
            },
            {
              label: '支付机构:',
              value: 'payChannelText',
              type: 'input',
            },
            {
              label: '付款方式:',
              value: 'payWayText',
              type: 'input',
            },
            {
              label: '支付单号:',
              value: 'no',
              type: 'input',
            },
            {
              label: '收款时间:',
              value: 'chargeTime',
              type: 'input',
            },
            {
              label: '审核状态:',
              value: 'checkStatusText',
              type: 'input',
            },
            // {
            //   label: '月结月份:',
            //   value: 'closeMonth',
            //   type: 'input',
            // },
            {
              label: '业务月份:',
              value: 'businessMonth',
              type: 'input',
            },
          ],
          rules: [],
        },
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            const params = {
              remark: this.form.remark,
              serialNo: this.form.no,
            };
            await handleMark(params);
            this.$message.success('操作成功');
            this.getTableData();
            this.$emit('input', false);
            break;
          case 'cancel':
            this.formData.ref.resetFields();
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
  .mark_ele {
    background: #f3f4f6;
    padding: 15px 15px 10px 15px;
    border-radius: 5px;
    ::v-deep.el-input__inner {
      background: #f3f4f6;
      border: none;
      font-size: 14px;
      color: $--color-text-primary;
      padding-left: 0;
    }
    ::v-deep.el-form-item--small.el-form-item {
      margin-bottom: 0;
    }
  }
  ::v-deep.elm-form .el-form-item__content .el-input {
    width: 180px;
  }
  .dis_flex {
    margin-top: 15px;
    display: flex;
    align-items: center;
    > span:first-child {
      flex: 0 0 40px;
    }
  }
</style>
