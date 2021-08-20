<template>
  <div class="errPage-container">
    <el-button icon="el-icon-arrow-left" class="pan-back-btn" @click="back"> 返回 </el-button>
    <el-row>
      <el-col :span="12">
        <h1 class="text-jumbo text-ginormous"> Oops! </h1>
        <span>你没有权限去该页面</span>
        <span>如有不满请联系你领导</span>
        <ul class="list-unstyled">
          <li>或者你可以去:</li>
          <li class="link-type">
            <router-link to="/index"> 返回首页 </router-link>
          </li>
        </ul>
      </el-col>
      <el-col :span="12">
        <img :src="errGif" width="313" height="428" alt="Girl has dropped her ice cream." />
      </el-col>
    </el-row>
  </div>
</template>

<script>
  import errGif from '@/assets/error_images/401.gif';

  export default {
    name: 'Page401',
    data() {
      return {
        errGif: `${errGif}?${new Date()}`,
      };
    },
    methods: {
      back() {
        if (this.$route.query.noGoBack) {
          this.$router.push({ path: '/' });
        } else {
          this.$router.go(-1);
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  .errPage-container {
    width: 800px;
    max-width: 100%;
    margin: 100px auto;
    .pan-back-btn {
      background: #008489;
      color: #fff;
      border: none !important;
    }
    .pan-gif {
      margin: 0 auto;
      display: block;
    }
    .pan-img {
      display: block;
      margin: 0 auto;
      width: 100%;
    }
    .text-jumbo {
      font-size: 60px;
      font-weight: 700;
      color: #484848;
      margin: 10px 0;
    }
    span {
      display: inline-block;
      margin: 15px 0;
      color: #333;
      font-size: 14px;
    }
    .list-unstyled {
      font-size: 14px;
      color: #333;
      li {
        padding-bottom: 10px;
      }
      a {
        color: #008489;
        text-decoration: none;
        &:hover {
          text-decoration: underline;
        }
      }
    }
  }
</style>
