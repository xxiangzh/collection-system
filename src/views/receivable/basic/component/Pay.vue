<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog pay"
    :visible.sync="dialogVisible"
    width="514px"
    append-to-body
  >
    <div>
      <div class="mb-20 pay-tip">
        <svg-icon name="warning"></svg-icon>
        <span v-if="form.isScan">请将如下收款码出示给客户，尽快完成支付</span>
        <span v-else>确认已收取以下金额的现金吗？</span>
      </div>
      <ul class="pay-detail">
        <li><span class="mr-20">物业项目</span>{{ form.projectName }}</li>
        <li><span class="mr-20">客户名称</span>{{ form.projectName }}</li>
        <li><span class="mr-20">收费对象</span>A栋2单元6C</li>
        <li><span class="mr-20">收款金额</span><span class="pay-detail-num">2000.00</span>元</li>
        <li v-if="form.isScan"><span class="mr-20">支付单号</span>350102012030230103120302130230203</li>
        <div class="pay-scan-img" v-if="form.isScan"></div>
      </ul>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-if="!form.isScan">确定</el-button>
      <el-button @click="handleClick('cancel')">返回</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';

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
        form: {},
      };
    },
    computed: {
      dialogTitle() {
        return this.form.isScan ? '扫码收款' : '现金收款';
      },
    },
    created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
      };
      console.log(this.form, 'this.form');
    },
    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      ...mapActions('selects', ['getSelectData']),
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.$emit('input', false);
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

<style lang="scss">
  .pay {
    &-scan-img {
      width: 180px;
      height: 180px;
      background: #eee;
      margin: auto;
    }
    &-detail {
      padding: 30px;
      background: #f3f6fb;
      border-radius: 2px;
      font-size: 14px;
      color: #1b355a;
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
    }
    &-tip {
      color: #1b355a;
      font-size: 15px;
      font-weight: bolder;
    }
  }
</style>
