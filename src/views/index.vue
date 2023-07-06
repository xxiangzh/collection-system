<template>
  <div class="dashboard">
    <div class="welcome">
      <h1>Welcome！</h1>
      <h2>欢迎使用{{ systemInfo.title }}</h2>
    </div>
  </div>
</template>

<script>
  import { mapState } from 'vuex';
  import bgImg from '@/assets/index.png';

  export default {
    data() {
      return {
        bgImg,
      };
    },
    computed: {
      ...mapState({
        systemInfo: (state) => state.menu.systemInfo,
      }),
    },
  };
</script>

<style lang="scss" scoped>
  .dashboard {
    height: calc(100vh - 130px);
    background: #fff url('@/assets/index.png') no-repeat;
    background-size: 100% 100%;
    .welcome {
      position: absolute;
      left: 65%;
      top: 50%;
      h1 {
        font-size: 45px;
        font-weight: bold;
        color: #333333;
        margin-bottom: 30px;
      }
      h2 {
        font-size: 28px;
        color: #666666;
      }
    }
  }
</style>
