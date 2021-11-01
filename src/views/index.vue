<template>
  <div class="dashboard">
    <div>
      <h2>欢迎使用{{ systemInfo.title }}</h2>
      <img :src="bgImg" />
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
    text-align: center;
    background: #fff;
    height: calc(100vh - 120px);
    display: flex;
    justify-content: center;
    align-items: center;
    h2 {
      font-size: 18px;
      text-align: center;
      color: #666666;
    }
    img {
      margin-top: -50px;
    }
  }
</style>
