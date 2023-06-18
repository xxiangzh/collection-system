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
          v-if="menuList.length > 0 && menuList.find((i) => i.children.length > 0)"
          :src="`${iframeUrl}&id=${employeeData.id}&tenantId=${employeeData.tenantId}`"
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
  import jsonp from 'fetch-jsonp';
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
      };
    },
    methods: {
      async handleNodeClick(data) {
        if (data?.value) {
          await this.simulateLogin();
          this.iframeTitle = data.label;
          this.iframeUrl = `${DOMAIN_NAME}${data.value}`;
          this.currentId = data.id;
        }
        this.$refs.listTree.setCurrentKey(this.currentId);
        try {
          this.getIsNewConnected();
        } catch (error) {
          console.log(error);
        }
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
          const url = `${DOMAIN_NAME}/webroot/decision/login/cross/domain?fine_username=${this.employeeData.employeeNo}&fine_password=${this.employeeData.systemUserPwd}&validity=-1`;
          const res = await jsonp(url, {
            timeout: 3000,
          });
          const { status, errorMsg, accessToken } = await res.json();
          if (status === 'fail') {
            return this.$message.error(errorMsg);
          }
          setFineToken(accessToken);
        } catch {
          this.$message.error('超时或服务器其他错误');
        }
      },
      // 放测试环境试下接口
      async getIsNewConnected() {
        if (!['localhost', 'test'].includes(import.meta.env.VITE_MODE_API_KEY)) return;
        const getUrl = () => {
          switch (import.meta.env.VITE_MODE_API_KEY) {
            case 'localhost':
              return 'http://192.168.18.104:8091/api';
            default:
              return 'http://120.78.178.167:8090/api';
          }
        };
        const res = await jsonp(getUrl(), {
          timeout: 5000,
          jsonpCallbackFunction: 'jsonp_report_api',
        });
        const flag = await res.json();
        console.log(flag);
        return flag;
      },
    },
    async mounted() {
      const _list = this.$store.state.menu.fullMenuData
        .find((i) => i.path === '/report')
        .children.find((i) => i.path === '/report/basic');
      this.menuList = _list.children
        .filter((i) => !i.meta.isHidden)
        .map((item) => {
          return {
            id: item.id,
            label: item.meta.title,
            children: item.children
              .filter((i) => !i.meta.isHidden)
              .map((it) => {
                return {
                  id: it.id,
                  value: it.path,
                  label: it.meta.title,
                  isHidden: it.meta.isHidden,
                };
              }),
          };
        });
      this.menuList.length > 0 &&
        this.menuList.find((i) => i.children.length > 0) &&
        this.handleNodeClick(this.menuList.find((i) => i.children.length > 0).children[0]);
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
  ::v-deep .el-tree-node:focus > .el-tree-node__content {
    background-color: #fff;
  }
  ::v-deep .el-tree-node__content:hover {
    background-color: #fff;
  }
  ::v-deep .el-tree--highlight-current .el-tree-node.is-current > .el-tree-node__content {
    background-color: #eef4fc;
  }
</style>
