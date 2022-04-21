<template>
  <div class="page-container">
    <div style="display: flex">
      <div style="min-width: 260px; background: #fff; border-right: 1px solid #d8d8d8">
        <div class="tree-title">报表列表</div>
        <el-tree
          :data="data"
          :props="defaultProps"
          :default-expand-all="true"
          @node-click="handleNodeClick"
          style="padding: 10px"
        />
      </div>
      <div style="height: calc(100vh - 175px - 15px); background: #fff; padding: 15px; width: 100%">
        <div style="font-size: 20px; margin-bottom: 15px; text-align: center">{{ iframeTitle }}</div>
        <iframe
          :src="iframeUrl"
          frameborder="0"
          width="100%"
          height="100%"
          style="height: calc(100% - 35px); border: 1px solid #d8d8d8"
        />
      </div>
    </div>
  </div>
</template>

<script>
  import jsonp from 'fetch-jsonp';
  import { DOMAIN_NAME, REPORT_LIST } from './constant/list.jsx';
  import Api from './service/api';

  export default {
    data() {
      return {
        iframeUrl: '',
        iframeTitle: '',
        data: REPORT_LIST,
        defaultProps: {
          children: 'children',
          label: 'label',
        },
      };
    },
    methods: {
      handleNodeClick(data) {
        if (data?.value) {
          this.iframeTitle = data.label;
          this.iframeUrl = `${DOMAIN_NAME}${data.value}`;
        }
      },
    },
    async mounted() {
      // 请求获取登录信息，并跨域请求模拟登录
      const { data } = await Api.portalApi({}, 'employeeMsg');
      const url = `${DOMAIN_NAME}/webroot/decision/login/cross/domain?fine_username=${data.employeeNo}&fine_password=${data.systemUserPwd}&validity=-1`;
      try {
        const res = await jsonp(url, {
          timeout: 3000,
        });
        const { status, errorMsg } = await res.json();
        if (status === 'fail') {
          return this.$message.error(errorMsg);
        }
      } catch {
        this.$message.error('超时或服务器其他错误');
      }
    },
  };
</script>

<style lang="scss" scoped>
  .tree-title {
    background: #f3f4f6;
    color: #1b355a;
    font-size: 16px;
    padding: 9px 15px;
    margin-top: 15px;
    font-weight: bold;
  }
  ::v-deep .el-tree-node__label {
    overflow: hidden;
    text-overflow: ellipsis;
  }
</style>
