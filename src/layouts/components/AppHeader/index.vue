<template>
  <el-header height="52px">
    <div></div>
    <div class="user-avatar-container">
      <div v-if="userData.tenantName" class="user-tenantname">{{ userData.tenantName }}</div>
      <el-badge
        v-if="isSFSystem"
        :value="messageCount"
        :max="99"
        :hidden="messageCount === 0"
        class="item"
        style="margin-right: 15px"
      >
        <i class="el-icon-bell" style="font-size: 18px; margin-left: 15px; cursor: pointer" @click="showMessageDialog = true" />
      </el-badge>
      <div class="user-avatar"><img :src="userData.imageUrl ? userData.imageUrl : avatarUrl" /></div>
      <Avatar v-if="userData.userName" :userName="userData.userName" :operate="operate" @click="onClick"> </Avatar>
    </div>
    <DialogCheck
      v-if="showMessageDialog"
      v-model="showMessageDialog"
      :getErrorList="getErrorList"
      @count="(v) => (messageCount = v)"
    />
  </el-header>
</template>

<script>
  import { mapMutations, mapState, mapActions } from 'vuex';
  import { Header } from 'element-ui';
  import { unifiedURI } from 'configs/baseUrl';
  import { SET_USER_DATA } from '@/store/mutation-types/user.js';
  import heardPng from '@/assets/head.png';
  import Avatar from './Avatar.vue';
  import DialogCheck from './DialogCheck.vue';
  import Api from './service/api';
  import { getSystemId } from '@/utils/auth';

  export default {
    components: {
      [Header.name]: Header,
      Avatar,
      DialogCheck,
    },
    data() {
      return {
        avatarUrl: heardPng, // 头像
        operate: ['退出登录', '返回上级'], // 头像下拉菜单
        messageCount: 0,
        showMessageDialog: false,
      };
    },
    computed: {
      ...mapState('user', ['userData']),
      isSFSystem() {
        return getSystemId() === '8';
      },
    },
    methods: {
      ...mapMutations('user', [SET_USER_DATA]),
      ...mapActions('user', ['logout']),
      onClick(key) {
        if (key === '退出登录') {
          this.logout();
        }
        if (key === '返回上级') {
          window.location.replace(`${unifiedURI()}#/unifiedPortal`);
        }
      },
      async getErrorList() {
        try {
          const { data } = await Api.baseApi({}, 'dataCheck');
          const tableData = [];
          data.forEach((item) => {
            Object.values(item.result).forEach((i) => {
              if (i.errorDetails) {
                i.errorDetails.forEach((v) => {
                  v.receivableMonth = item.receivableMonth;
                });
                tableData.push(...i.errorDetails);
              }
            });
          });
          return {
            data,
            tableData,
          };
        } catch (error) {
          console.log(error);
        }
      },
    },
    mounted() {
      this.isSFSystem &&
        this.getErrorList().then((value) => {
          this.messageCount = value.tableData.length;
        });
    },
  };
</script>
<style lang="scss" scoped>
  ::v-deep.el-header {
    padding: 0;
    height: 0;
  }
  .user-avatar-container {
    display: flex;
    align-items: center;
    margin-right: 20px;
    .user-tenantname {
      height: 32px;
      line-height: 32px;
      color: #252525;
      padding-right: 15px;
      border-right: 1px solid #eee;
    }
    .user-avatar {
      padding-left: 15px;
      padding-right: 8px;
      img {
        width: 36px;
        height: 36px;
        border-radius: 50%;
      }
    }
  }
  ::v-deep.el-badge.item .el-badge__content {
    line-height: 15px;
  }
</style>
