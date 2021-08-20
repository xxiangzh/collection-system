<template>
  <el-header>
    <div :class="[{ 'is-active': isActive, 'hamburger-btn': true }]" @click="toggleClick">
      <svg-icon name="hamburger" class="svg-icon"></svg-icon>
    </div>
    <div class="user-avatar-container">
      <span>{{ userData.nickName }}</span>
      <Avatar :avatar="userData.headImage" :operate="operate" @click="onClick"> </Avatar>
    </div>
  </el-header>
</template>

<script>
  import { Header } from 'element-ui';
  import SvgIcon from '@/components/SvgIcon/index.vue';
  import avatarImg from '@/assets/logo.png';
  import { mapMutations, mapState } from 'vuex';
  import { removeToken } from '@/utils/auth';
  import { unifiedURI } from '@/configs/baseUrl';
  import { SET_USER_DATA } from '@/store/mutation-types/user.js';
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
        avatar: avatarImg, // 头像
        operate: ['退出系统'], // 头像下拉菜单
      };
    },
    computed: {
      ...mapState('user', ['userData']),
    },
    methods: {
      ...mapMutations('user', [SET_USER_DATA]),
      onClick(key) {
        if (key === '退出系统') {
          removeToken();
          this[SET_USER_DATA]({});
          window.location.replace(`${unifiedURI()}`);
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
  }
</style>
