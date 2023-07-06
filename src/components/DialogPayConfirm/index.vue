<template>
  <el-dialog
    @close="handleClose"
    title="收款确认"
    lock-scroll
    class="normal-dialog pay"
    :visible.sync="dialogVisible"
    width="514px"
    append-to-body
  >
    <div>
      <div class="mb-20 pay-tip">
        <svg-icon name="warning"></svg-icon>
        <span v-if="payTip">{{ payTip }}</span>
        <template v-else>
          <span>确认已收取以下金额的现金吗？</span>
        </template>
      </div>
      <ul class="pay-detail">
        <template v-for="item in fieldsList">
          <li v-if="item.value" :key="item.label">
            <span class="mr-20 pay-detail-label">{{ item.label }}</span>
            <span v-if="item.render" v-html="item.render" />
            <span v-else>{{ item.value }}</span>
          </li>
        </template>
        <template v-if="isPayType">
          <li style="display: flex; align-items: baseline">
            <span class="mr-20">付款方式</span>
            <payType :form.sync="form" v-bind="$attrs" v-on="$listeners" />
          </li>
        </template>
      </ul>
      <slot name="payBottomContent"></slot>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" :disabled="isPayType && !form.payChannel" @click="$emit('pay')" v-preventReClick>确定</el-button>
      <el-button @click="handleClose">返回</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import payType from '@/components/PayType/index.vue';

  export default {
    name: 'DialogPayConfirm',
    props: {
      value: {
        type: Boolean,
        default: false,
      },
      form: {
        type: Object,
        default: () => {},
      },
      dTitle: {
        type: String,
      },
      payTip: {
        type: String,
      },
      isPayType: {
        type: Boolean,
        default: true,
      },
      fields: {
        type: Array,
        default: () => [],
      },
    },
    components: {
      payType,
    },
    computed: {
      fieldsList() {
        const arr =
          this.fields.length > 0
            ? this.fields
            : [
                {
                  label: '物业项目',
                  value: this.form.projectName,
                },
                {
                  label: '客户名称',
                  value: this.form.customerName || this.form.renterName,
                },
                {
                  label: '计费对象',
                  value: this.form.chargeObjectName || this.form.plateNo,
                },
                {
                  label: '收款金额',
                  value: this.form.chargeAmount || this.form.amount,
                  render: `<span class="pay-detail-num">${this.form.chargeAmount || this.form.amount}</span><span> 元</span>`,
                },
              ];
        return arr;
      },
    },
    data() {
      return {
        dialogVisible: this.value, // 用于在支付方式组件监听show字段
      };
    },
    methods: {
      handleClose() {
        this.dialogVisible = false;
        setTimeout(() => {
          this.$emit('input', false);
        }, 500);
      },
    },
  };
</script>

<style lang="scss" scoped>
  ::v-deep .pay {
    &-detail {
      padding: 30px;
      background: #f3f6fb;
      border-radius: 2px;
      font-size: 14px;
      color: $--color-text-primary;
      li {
        margin-bottom: 30px;
        &:last-child {
          margin-bottom: 0px;
        }
      }
      &-num {
        font-size: 18px;
        color: #f55023;
        font-weight: bolder;
      }
      &-label {
        min-width: 56px;
        display: inline-block;
        text-align: right;
      }
    }
    &-tip {
      color: $--color-text-primary;
      font-size: 15px;
      font-weight: bolder;
    }
  }
</style>
