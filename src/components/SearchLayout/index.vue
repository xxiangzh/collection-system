<template>
  <div class="search-form search-form-up">
    <slot></slot>
    <el-button type="text" size="medium" @click="loadMore" v-if="!disabled && isHidden"
      >更多<i class="el-icon-arrow-down"></i
    ></el-button>
    <el-button type="text" size="medium" @click="loadHidden" v-if="!disabled && !isHidden"
      >收起<i class="el-icon-arrow-up"></i
    ></el-button>
  </div>
</template>

<script>
  export default {
    props: {
      data: {
        type: Array,
        default: () => [],
      },
    },
    data() {
      return {
        isHidden: true,
        disabled: false,
      };
    },
    created() {
      this.loadMore();
      this.$nextTick(() => {
        this.loadHidden();
      });
    },
    methods: {
      loadMore() {
        this.isHidden = false;
        this.$emit('getFormFields', [...this.data]);
      },
      loadHidden() {
        this.isHidden = true;
        const formData = [];
        const hiddens = [];
        for (const i of this.data) {
          if (!i.hidden) formData.push(i);
          if (i.hidden) hiddens.push(i.hidden);
        }
        this.disabled = !hiddens.length;
        this.$emit('getFormFields', [...formData]);
      },
    },
  };
</script>

<style>
  .search-form-up .el-form {
    display: inline;
  }
</style>
