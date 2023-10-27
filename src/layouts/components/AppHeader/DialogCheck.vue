<template>
  <el-dialog
    @close="$emit('input', false)"
    title="消息提示"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="455px"
  >
    <el-empty description="暂无数据" :image-size="100" v-if="isEmpty" />
    <div v-else v-loading="loading">
      <div>
        <i class="el-icon-warning" style="color: #ffaa32" />
        <span class="warningTip"> 您有新的预警任务需要马上执行</span>
      </div>
      <el-divider />
      <div v-for="(item, index) in tableData" :key="index">
        <div class="itemLine">
          <span class="itemLabel">任务名称</span>
          <span class="itemValue">{{ item.taskName || '-' }}</span>
        </div>
        <div class="itemLine">
          <span class="itemLabel">物业项目</span>
          <span class="itemValue">{{ item.projectName || '-' }}</span>
        </div>
        <div class="itemLine">
          <span class="itemLabel">异常数据</span>
          <span class="itemValue">{{ item.chargeObjectName }} {{ item.customerName }}</span>
        </div>
        <div class="itemLine">
          <!-- <span style="color: #999">{{ item.receivableMonth }}</span> -->
          <el-button type="text" class="buttonLink" @click="routeLink(item)">立即查看 ></el-button>
        </div>
        <el-divider v-if="index !== tableData.length - 1" />
      </div>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button @click="$emit('input', false)">关闭</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import Api from './service/api';

  export default {
    name: 'DialogCheck',
    data() {
      return {
        dialogVisible: true,
        loading: false,
        isEmpty: false,
        tableData: [],
        checkResult: [],
      };
    },
    async created() {
      try {
        this.loading = true;
        const { data } = await Api.baseApi({}, 'dataCheck');
        this.loading = false;
        this.checkResult = data;
        data.forEach((item) => {
          Object.values(item.result).forEach((i) => {
            if (i.errorDetails) {
              i.errorDetails.forEach((v) => {
                v.receivableMonth = item.receivableMonth;
              });
              this.tableData.push(...i.errorDetails);
            }
          });
        });
        this.isEmpty = !this.tableData.length;
      } catch (error) {
        console.log(error);
        this.loading = false;
      }
    },
    methods: {
      routeLink(item) {
        this.$emit('input', false);
        this.$router.push({
          path: `/charge/data-check`,
          query: {
            t: new Date().getTime(),
            item,
            checkResult: this.checkResult.find(
              (i) => i.projectId === item.projectId && i.receivableMonth === item.receivableMonth
            ).result,
          },
        });
      },
    },
  };
</script>
<style lang="scss" scoped>
  .normal-dialog {
    .warningTip {
      color: $--color-text-primary;
      font-weight: 600;
    }
    ::v-deep .el-dialog__body {
      padding: 20px;
      max-height: 500px;
      overflow-y: scroll;
    }
    .itemLine {
      margin-bottom: 15px;
    }
    .display-flex-between {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .itemLabel {
      color: $--color-text-regular;
    }
    .itemValue {
      color: $--color-text-primary;
      margin-left: 48px;
    }
    .buttonLink {
      padding: 0;
      border: 0;
    }
  }
</style>
