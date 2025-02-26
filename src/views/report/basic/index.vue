<template>
  <div class="page-container">
    <div style="display: flex">
      <div style="min-width: 260px; background: #fff; border-right: 1px solid #d8d8d8">
        <div class="tree-title">报表列表</div>
        <div style="max-height: calc(100vh - 150px - 50px); overflow-y: auto">
          <el-tree
            ref="listTree"
            :data="menuList"
            :props="{
              children: 'children',
              label: 'label',
            }"
            :default-expand-all="true"
            @node-click="handleNodeClick"
            node-key="id"
            style="padding: 10px"
            highlight-current
          />
        </div>
      </div>
      <div style="height: calc(100vh - 150px); background: #fff; padding: 15px; width: 100%">
        <div style="font-size: 20px; margin-bottom: 15px; text-align: center">{{ iframeTitle }}</div>
        <iframe
          v-if="fullMenuList.length > 0"
          :src="iframeUrl"
          frameborder="0"
          width="100%"
          height="100%"
          style="height: calc(100% - 35px); border: 1px solid #d8d8d8"
        />
        <el-empty v-else description="暂无数据" style="height: 100%" />
      </div>
    </div>
  </div>
</template>

<script>
  // import jsonp from 'fetch-jsonp';
  import { setFineToken } from '@/utils/auth';
  import { DOMAIN_NAME } from './constant/list.jsx';
  import Api from './service/api';

  export default {
    data() {
      return {
        iframeUrl: '',
        iframeTitle: '',
        currentId: '',
        menuList: [],
        employeeData: {},
        fullMenuList: [],
      };
    },
    methods: {
      async handleNodeClick(data) {
        if (data?.isLeaf) {
          await this.simulateLogin();
          this.iframeTitle = data.label;
          this.iframeUrl = `${DOMAIN_NAME}${data.value}${data.value.indexOf('?') === -1 ? '?' : '&'}id=${
            this.employeeData.id
          }&tenantId=${this.employeeData.tenantId}`;
          this.currentId = data.id;
        }
        this.$refs.listTree.setCurrentKey(this.currentId);
      },
      async simulateLogin() {
        // 请求获取登录信息，并跨域请求模拟登录
        try {
          const { data } = await Api.portalApi({}, 'employeeMsg');
          this.employeeData = {
            ...data,
            // 固定用管理员账户登录
            // employeeNo: '21091702',
            // systemUserPwd: '7t1eubir',
          };
          // const url = `${DOMAIN_NAME}/webroot/decision/login/cross/domain?fine_username=${this.employeeData.employeeNo}&fine_password=${this.employeeData.systemUserPwd}&validity=-1`;
          // const res = await jsonp(url, {
          //   timeout: 3000,
          // });
          // const { status, errorMsg, accessToken } = await res.json();
          // if (status === 'fail') {
          //   return this.$message.error(errorMsg);
          // }
          // setFineToken(accessToken);

          if (data.token) {
            setFineToken(data.token);
          }
        } catch {
          this.$message.error('超时或服务器其他错误');
        }
      },
    },
    async mounted() {
      const cycleArr = (arr) => {
        return arr
          .filter((i) => !i.meta.isHidden)
          .map((item) => {
            const _item = {
              id: item.id,
              value: item.path,
              label: item.meta.title,
              isLeaf: item.nodeType === 'MENU',
            };
            if (item.nodeType === 'MENU') this.fullMenuList.push(_item);
            return {
              ..._item,
              children: item.children?.length > 0 ? cycleArr(item.children) : [],
            };
          });
      };

      const _list = this.$store.state.menu.fullMenuData
        .find((i) => i.path === '/report')
        .children.find((i) => i.path === `/report/${this.$route.meta.typeName}`);
      this.menuList = cycleArr(_list.children);
      this.fullMenuList.length > 0 && this.handleNodeClick(this.fullMenuList[0]);
    },
  };
</script>

<style lang="scss" scoped>
  .tree-title {
    background: #f3f4f6;
    color: $--color-text-primary;
    font-size: 16px;
    padding: 9px 15px;
    margin-top: 15px;
    font-weight: bold;
  }
  .page-container::v-deep .el-tree-node__label {
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .page-container::v-deep .el-tree-node:focus > .el-tree-node__content {
    background-color: #fff;
  }
  .page-container::v-deep .el-tree-node__content:hover {
    background-color: #fff;
  }
  .page-container::v-deep .el-tree--highlight-current .el-tree-node.is-current > .el-tree-node__content {
    background-color: #eef4fc;
  }
</style>
