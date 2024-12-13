<template>
  <div id="app" :class="{ poweredByQiankun }">
    <router-view />
  </div>
</template>

<script>
  import { qiankunWindow } from 'vite-plugin-qiankun/dist/helper';

  export default {
    data() {
      return {
        poweredByQiankun: qiankunWindow.__POWERED_BY_QIANKUN__,
      };
    },
  };
</script>

<style lang="scss">
  #app {
    font-family: webfont;
  }
  #app.poweredByQiankun {
    height: 100%;

    .micro-component {
      height: 100%;
      display: flex;
      flex-direction: column;
      overflow-y: auto;

      &.horizontal-layout-container {
        padding: 0 !important;
        height: 100%;
      }

      > .content .router-component {
        height: 100%;
        display: flex;
        flex-direction: column;
        overflow-y: auto;
      }

      > .table-content {
        background-color: #fff;
        padding: 15px;
        flex: 1;
      }
    }
  }
</style>
