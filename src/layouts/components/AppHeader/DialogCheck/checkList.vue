<template>
  <el-empty description="暂无数据" :image-size="100" v-if="isEmpty" />
  <div v-else v-loading="loading">
    <div v-if="!loading">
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
</template>

<script>
  import router from '@/router';

  export default {
    props: ['getErrorList'],
    data() {
      return {
        loading: false,
        isEmpty: false,
        tableData: [],
        checkResult: [],
      };
    },
    async created() {
      try {
        this.loading = true;
        const { data, tableData } = await this.getErrorList();
        this.checkResult = data;
        this.tableData = tableData;
        this.isEmpty = !this.tableData.length;
        this.$emit('count', tableData.length);
        this.loading = false;
      } catch (error) {
        this.loading = false;
        this.isEmpty = true;
      }
    },
    methods: {
      routeLink(item) {
        this.$emit('input', false);
        router.push({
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
  .warningTip {
    color: $--color-text-primary;
    font-weight: 600;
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
</style>
