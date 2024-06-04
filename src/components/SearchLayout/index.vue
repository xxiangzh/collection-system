<template>
  <div class="search-form search-form-up">
    <slot></slot>
    <el-button type="text" size="medium" @click="loadMore" v-if="!disabled && isHidden" style="color: #666666"
      >更多<i class="el-icon-arrow-down"></i
    ></el-button>
    <el-button type="text" size="medium" @click="loadHidden" v-if="!disabled && !isHidden" style="color: #666666"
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
      this.loadHidden();
    },
    methods: {
      loadMore() {
        this.isHidden = false;
        for (const i of this.data) {
          if (i.hidden) {
            const className = i.className.replace(/ isShow/g, '');
            i.className = className;
          }
        }
        this.$emit('getFormFields', [...this.data]);
        this.$store.commit(`table/SET_EXPAND`, !this.isHidden);
      },
      loadHidden() {
        this.isHidden = true;
        const hiddens = [];

        for (const i of this.data) {
          if (i.hidden) {
            hiddens.push(i.hidden);
            i.className = `${i.className} isShow`;
          }
        }
        this.disabled = !hiddens.length;
        this.$emit('getFormFields', [...this.data]);
        this.$store.commit(`table/SET_EXPAND`, !this.isHidden);
      },
    },
  };
</script>

<style>
  .search-form-up .el-form {
    display: inline;
  }
  .search-form .isShow {
    display: none;
  }
</style>
