<template>
  <el-dialog :title="dialogTitle" lock-scroll class="normal-dialog" :visible.sync="dialogData.show" width="450px">
    <div class="el-form-item--small el-form-item"
      >物业项目：{{ dialogData.data.length > 0 ? dialogData.data[0].projectName : '' }}</div
    >
    <div class="el-form-item--small el-form-item">收款时间：{{ startDate }} 至 {{ endDate }}</div>
    <div class="el-form-item--small el-form-item">{{ dialogData.title }}条数：{{ dialogData.data.length }}</div>
    <div class="el-form-item--small el-form-item">合计金额：{{ sum }}</div>
    <span slot="footer" class="flex-center">
      <el-button type="primary" @click="$emit('action', 'save')">保存</el-button>
      <el-button @click="$set(dialogData, 'show', false)">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { formatTime } from '@/utils/util';

  export default {
    name: 'DialogForm',
    props: ['dialogData'],
    data() {
      return {
        startDate: '',
        endDate: '',
        sum: 0,
      };
    },
    computed: {
      dialogTitle() {
        return `批量${this.dialogData.title}`;
      },
    },
    watch: {
      'dialogData.data': {
        handler() {
          const dateArr = this.dialogData.data.map((item) => new Date(item.chargeTime).getTime()).sort((a, b) => a - b);
          this.startDate = formatTime(new Date(dateArr[0]), '{y}-{m}-{d}');
          this.endDate = formatTime(new Date(dateArr[dateArr.length - 1]), '{y}-{m}-{d}');
          this.sum =
            this.dialogData.data.length === 0 ? 0 : this.dialogData.data.map((item) => item.amount).reduce((pv, cv) => pv + cv);
        },
      },
    },
  };
</script>

<style lang="scss" scoped>
  .normal-dialog::v-deep .el-dialog__body {
    padding: 25px 40px;
  }
  .normal-dialog::v-deep .el-dialog__footer {
    margin: 0;
  }
  .el-form-item--small.el-form-item {
    &:last-child {
      margin: 0;
    }
  }
</style>
