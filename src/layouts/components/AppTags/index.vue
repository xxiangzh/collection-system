<template>
  <div class="tags" v-if="showTags">
    <ul>
      <li
        class="tags-li"
        v-for="(item, index) in tagsList"
        :class="{ active: isActive(item.path) }"
        :key="index"
        @click.middle="closeTags(index)"
      >
        <router-link :to="item.path" class="tags-li-title">
          <el-tooltip class="item" effect="dark" :content="item.title" :open-delay="500" placement="top">
            <span>{{ item.title }} </span>
          </el-tooltip>
        </router-link>
        <span v-show="!showIcon" class="tags-li-icon" @click="closeTags(index)"><i class="el-icon-close"></i></span>
      </li>
    </ul>
    <div class="tags-close-box">
      <el-dropdown @command="handleTags" trigger="click">
        <!-- <i class="el-icon-arrow-down el-icon--right"></i> -->
        <el-button type="text" icon="el-icon-arrow-down" class="tags-close-btn"></el-button>
        <el-dropdown-menu size="small" slot="dropdown">
          <el-dropdown-item command="other">关闭其他</el-dropdown-item>
          <el-dropdown-item command="all">关闭所有</el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
    </div>
  </div>
</template>
<script>
  import bus from './bus';

  export default {
    name: 'AppTags',
    data() {
      return {
        tagsList: [],
      };
    },
    methods: {
      isActive(path) {
        return path === this.$route.path;
      },
      // 关闭单个标签
      closeTags(index) {
        const delItem = this.tagsList.splice(index, 1)[0];
        const item = this.tagsList[index] ? this.tagsList[index] : this.tagsList[index - 1];
        if (item) {
          delItem.path === this.$route.path && this.$router.push(item.path);
        } else {
          this.$router.push('/');
        }
      },
      // 关闭全部标签
      closeAll() {
        this.tagsList = [];
        this.$router.push('/');
      },
      // 关闭其他标签
      closeOther() {
        const curItem = this.tagsList.filter((item) => {
          return item.path === this.$route.path;
        });
        this.tagsList = curItem;
      },
      // 设置标签
      setTags(route) {
        const isExist = this.tagsList.some((item) => {
          return item.path === route.path;
        });
        if (!isExist) {
          if (this.tagsList.length >= 8) {
            this.tagsList.shift();
          }
          this.tagsList.push({
            title:
              this.$store.state.menu.flatMenuData?.find((item) => item?.path === route.path)?.meta?.title ?? route.meta.title,
            path: route.path,
            name: route.matched[1].components.default.name,
          });
        }
        bus.$emit('tags', this.tagsList);
      },
      handleTags(command) {
        command === 'other' ? this.closeOther() : this.closeAll();
      },
    },
    computed: {
      showTags() {
        return this.tagsList.length > 0;
      },
      showIcon() {
        return this.tagsList.length === 1 && this.tagsList[0].title === '首页';
      },
    },
    watch: {
      $route(newValue) {
        this.setTags(newValue);
      },
    },
    created() {
      this.setTags(this.$route);
      // 监听关闭当前页面的标签页
      // bus.$on('close_current_tags', () => {
      //   for (let i = 0, len = this.tagsList.length; i < len; i++) {
      //     const item = this.tagsList[i];
      //     if (item.path === this.$route.path) {
      //       if (i < len - 1) {
      //         this.$router.push(this.tagsList[i + 1].path);
      //       } else if (i > 0) {
      //         this.$router.push(this.tagsList[i - 1].path);
      //       } else {
      //         this.$router.push('/');
      //       }
      //       this.tagsList.splice(i, 1);
      //     }
      //   }
      // });
    },
  };
</script>

<style lang="scss" scoped>
  .tags {
    position: relative;
    height: 40px;
    overflow: hidden;
    background: #fff;
    padding-right: 120px;
    box-shadow: 0px 2px 5px 0px rgba(0, 0, 0, 0.05);
    border-left: 1px solid #eee;
  }

  .tags ul {
    box-sizing: border-box;
    width: 100%;
    height: 100%;
  }

  .tags-li {
    float: left;
    margin: 3px 5px 2px 3px;
    border-radius: 3px;
    font-size: 14px;
    font-weight: 545;
    overflow: hidden;
    cursor: pointer;
    height: 40px;
    line-height: 36px;
    border-right: 1px solid #e9eaec;
    /* border: 1px solid #e9eaec; */
    background: #fff;
    padding: 0 8px 0 10px;
    vertical-align: middle;
    color: #333;
    -webkit-transition: all 0.3s ease-in;
    -moz-transition: all 0.3s ease-in;
    transition: all 0.3s ease-in;
  }
  .tags-li:hover .tags-li-icon {
    display: inline-block;
  }
  // .tags-li-icon {
  //   /* display: none; */
  // }
  .tags-li-icon:hover {
    color: #2d73da;
  }

  .tags-li:not(.active):hover {
    background: #f8f8f8;
  }

  .tags-li.active {
    background-color: #fff !important;
    color: #2d73da;
  }

  .tags-li-title {
    float: left;
    line-height: 36px;
    max-width: 80px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    margin-right: 3px;
    /* color: #666; */
  }

  .tags-li.active .tags-li-title {
    color: rgb(45, 115, 218);
  }
  .tags-close-box {
    cursor: pointer;
    position: absolute;
    right: 0;
    top: 0;
    box-sizing: border-box;
    text-align: center;
    width: 30px;
    height: 40px;
    line-height: 40px;
    background: #fff;
    box-shadow: -1px 0px 0px 0px #dddddd;
    z-index: 10;
    .tags-close-btn {
      width: 30px;
      color: inherit;
      &:hover {
        color: #2d73da;
      }
    }
  }
</style>
