<template>
  <el-container class="wrapper" :class="{ hideSidebar: isCollapse }">
    <app-side class="wrapper-side" :isCollapse="isCollapse" @toggleSideBar="(val) => (isCollapse = val)"></app-side>
    <div class="wrapper-container">
      <app-header class="wrapper-container-header"></app-header>
      <app-tags></app-tags>
      <el-main class="wrapper-container-main" style="min-height: calc(100vh - 93px)">
        <app-main />
      </el-main>
    </div>
  </el-container>
</template>

<script>
  import { Container, Main, Table, TableColumn } from 'element-ui';
  import { AppSide, AppMain, AppHeader, AppTags } from './components';
  import bus from './components/AppTags/bus';

  export default {
    components: {
      [Container.name]: Container,
      [Main.name]: Main,
      [Table.name]: Table,
      [TableColumn.name]: TableColumn,
      AppSide,
      AppMain,
      AppHeader,
      // PageHeader,
      AppTags,
    },
    data() {
      return {
        isCollapse: false,
        // isHiddenTitle: false,
      };
    },
    created() {
      // 只有在标签页列表里的页面才使用keep-alive，即关闭标签之后就不保存到内存中了。
      bus.$on('tags', (msg) => {
        const arr = [];
        for (let i = 0, len = msg.length; i < len; i++) {
          msg[i].name && arr.push(msg[i].name);
        }
        this.tagsList = arr;
      });
    },
    computed: {
      // contentMinHeight() {
      //   // return this.isHiddenTitle ? `calc(100vh - 134px)` : `calc(100vh - 175px)`;
      //   return this.isHiddenTitle ? `calc(100vh - 120px)` : `calc(100vh - 120px)`;
      // },
    },
    watch: {
      // $route: {
      //   handler(route) {
      //     this.isHiddenTitle = route.meta.isHiddenTitle;
      //   },
      //   immediate: true,
      // },
    },
  };
</script>

<style lang="scss" scope>
  .wrapper {
    // min-height: 100vh;
    width: 100%;
    height: 100vh;
    overflow-x: auto;
    overflow-y: hidden;
    .el-main {
      overflow: initial;
      padding: 0px;
    }
    &-side {
      min-height: 100vh;
      width: $sideBarWidth !important;
      position: fixed;
      font-size: 0px;
      top: 0;
      bottom: 0;
      left: 0;
      overflow: hidden;
      z-index: 1001;
    }
    &-container {
      min-height: 100vh;
      width: 100%;
      min-width: 1100px;
      margin-left: $sideBarWidth;
      position: relative;
      overflow: hidden;
      &-header {
        display: flex;
        align-items: center;
        border-bottom: 1px solid #eee;
        justify-content: space-between;
      }
      .page-header {
        height: auto !important;
        padding: 15px;
      }
      &-main {
        // min-height: calc(100vh);
        background-color: #f4f4f4;
        > .content {
          height: calc(100vh - 94px);
          .router-component {
            height: 100%;
            display: flex;
            flex-direction: column;
            overflow-y: auto;
          }
        }
      }
    }
  }

  .hideSidebar {
    .wrapper-side {
      width: 80px !important;
    }
    .wrapper-container {
      margin-left: 80px;
    }
  }
</style>
