<template>
  <div class="search_wrap">
    <slot></slot>
    <el-button type="text" size="medium" v-if="!isHidden && showMoreFlag" @click="showMoreFn"
      >更多<i class="el-icon-arrow-down"></i
    ></el-button>
    <el-button type="text" size="medium" v-if="isHidden && showMoreFlag" @click="showMoreFn"
      >收起<i class="el-icon-arrow-up"></i
    ></el-button>
  </div>
</template>

<script>
  export default {
    props: {
      showMoreFlag: {
        type: Boolean,
        default: false,
      },
    },
    data() {
      return {
        isHidden: false,
      };
    },
    methods: {
      showMoreFn() {
        this.isHidden = !this.isHidden;
        this.$emit('showMoreBtn', this.isHidden);
      },
    },
  };
</script>

<style lang="scss" scoped>
  .search_wrap {
    background-color: #fff;
    padding: 15px 15px 0;
    margin-bottom: 10px;
    .el-form {
      display: inline;
    }
    ::v-deep.is-hidden {
      display: none;
    }
  }
</style>
