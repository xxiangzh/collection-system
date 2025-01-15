<template>
  <el-header height="52px">
    <div></div>
    <div class="user-avatar-container">
      <div v-if="userData.tenantName" class="user-tenantname">{{ userData.tenantName }}</div>
      <message></message>
      <div class="user-avatar"><img :src="userData.imageUrl ? userData.imageUrl : avatarUrl" /></div>
      <Avatar v-if="userData.userName" :userName="userData.userName" :operate="operate" @click="onClick"> </Avatar>
    </div>
  </el-header>
</template>

<script>
  import { mapMutations, mapState, mapActions } from 'vuex';
  import { Header } from 'element-ui';
  import { unifiedURI } from 'configs/baseUrl';
  import { SET_USER_DATA } from '@/store/mutation-types/user.js';
  import heardPng from '@/assets/head.png';
  import Avatar from './Avatar.vue';
  import Message from './message.vue';

  export default {
    components: {
      [Header.name]: Header,
      Avatar,
      Message,
    },
    data() {
      return {
        avatarUrl: heardPng, // 头像
        operate: ['退出登录', '返回上级'], // 头像下拉菜单
      };
    },
    computed: {
      ...mapState('user', ['userData']),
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
</style>
