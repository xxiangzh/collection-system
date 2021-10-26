<template>
  <el-header>
    <div :class="[{ 'is-active': isActive, 'hamburger-btn': true }]" @click="toggleClick">
      <svg-icon name="hamburger" class="svg-icon"></svg-icon>
    </div>
    <div class="user-avatar-container">
      <span v-if="userData.tenantName" class="user-tenantname">{{ userData.tenantName }}</span>
      <span v-if="userData.userName">欢迎您，{{ userData.userName }}</span>
      <Avatar :avatar="userData.imageUrl ? userData.imageUrl : avatarUrl" :operate="operate" @click="onClick"> </Avatar>
    </div>
  </el-header>
</template>

<script>
  import { mapMutations, mapState, mapActions } from 'vuex';
  import { Header } from 'element-ui';
  import SvgIcon from '@/components/SvgIcon/index.vue';
  import { SET_USER_DATA } from '@/store/mutation-types/user.js';
  import { unifiedURI } from 'configs/baseUrl';
  import heardPng from '@/assets/head.png';
  import Avatar from './Avatar.vue';

  export default {
    components: {
      [Header.name]: Header,
      Avatar,
      SvgIcon,
    },
    data() {
      return {
        isActive: true,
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
      toggleClick() {
        this.$emit('toggleSideBar', this.isActive);
        this.isActive = !this.isActive;
      },
    },
  };
</script>
<style lang="scss" scoped>
  ::v-deep.el-header {
    padding: 0;
    height: 0;
  }
  .hamburger-btn {
    padding: 0 20px;
    cursor: pointer;
  }
  .svg-icon {
    width: 20px;
    height: 20px;
    vertical-align: middle;
  }
  .is-active {
    transform: rotate(180deg);
  }
  .user-avatar-container {
    display: flex;
    align-items: center;
    .user-tenantname {
      color: #2d73da;
      &::after {
        content: '|';
        margin: 0 10px;
      }
    }
  }
</style>
