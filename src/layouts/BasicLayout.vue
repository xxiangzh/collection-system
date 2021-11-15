<template>
  <el-container class="wrapper" :class="{ hideSidebar: isCollapse }">
    <app-side class="wrapper-side" :isCollapse="isCollapse"></app-side>
    <div class="wrapper-container">
      <app-header class="wrapper-container-header" @toggleSideBar="(val) => (isCollapse = val)"></app-header>
      <page-header class="page-header"></page-header>
      <el-main class="wrapper-container-main" :style="{ minHeight: contentMinHeight }">
        <app-main />
      </el-main>
    </div>
  </el-container>
</template>

<script>
  import { Container, Main, Table, TableColumn } from 'element-ui';
  import { AppSide, AppMain, AppHeader, PageHeader } from './components';

  export default {
    components: {
      [Container.name]: Container,
      [Main.name]: Main,
      [Table.name]: Table,
      [TableColumn.name]: TableColumn,
      AppSide,
      AppMain,
      AppHeader,
      PageHeader,
    },
    data() {
      return {
        isCollapse: false,
        isHiddenTitle: false,
      };
    },
    computed: {
      contentMinHeight() {
        return this.isHiddenTitle ? `calc(100vh - 89px)` : `calc(100vh - 140px)`;
      },
    },
    watch: {
      $route: {
        handler(route) {
          this.isHiddenTitle = route.meta.isHiddenTitle;
        },
        immediate: true,
      },
    },
  };
</script>

<style lang="scss" scope>
  .wrapper {
    min-height: 100vh;
    width: 100%;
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
        // min-height: calc(100vh - 140px);
        background-color: #f0f2f5;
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
