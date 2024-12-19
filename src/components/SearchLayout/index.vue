<template>
  <div class="search-form search-form-up" ref="searchForm">
    <slot></slot>
    <div class="search-form-button" ref="searchFormButton">
      <el-button type="primary" size="small" @click="$emit('handleClick', 'search')">查询</el-button>
      <el-button type="default" size="small" @click="$emit('handleClick', 'reset')">重置</el-button>
      <el-button type="text" size="small" @click="loadMore" v-show="isShowExpandButton && isHidden" style="color: #666666"
        >更多<i class="el-icon-arrow-down"></i
      ></el-button>
      <el-button type="text" size="small" @click="loadHidden" v-show="isShowExpandButton && !isHidden" style="color: #666666"
        >收起<i class="el-icon-arrow-up"></i
      ></el-button>
    </div>
  </div>
</template>

<script>
  // import bus from '@/layouts/components/AppTags/bus';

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
        formContentWidth: 0,
        elFormItemElement: null,
        isShowExpandButton: true,
      };
    },
    created() {
      this.$emit('getFormFields', this.data);

      this.$nextTick(() => {
        this.formContentWidth = this.$refs.searchForm.offsetWidth - this.$refs.searchFormButton.offsetWidth - 30; // 30 为searchForm padding
        console.log(this.$refs.searchForm.offsetWidth, this.$refs.searchFormButton.offsetWidth);
        // 获取search-form元素
        const searchFormElement = document.querySelector('.search-form');

        // 使用querySelectorAll获取其下所有el-form-item类的子元素
        this.elFormItemElement = searchFormElement.querySelectorAll('.el-form-item');

        this.loadHidden();
      });
      // bus.$on('toggleSideBar', () => {
      //   if (this.isHidden) {
      //     this.loadMore();
      //     this.loadHidden();
      //   }
      // });
    },
    methods: {
      loadMore() {
        this.$store.commit(`table/SET_EXPAND`, !this.isHidden);
        this.isHidden = false;
        this.$nextTick(() => {
          this.elFormItemElement.forEach((item) => {
            item.classList.remove('isHidden');
          });
        });
      },
      loadHidden() {
        this.$store.commit(`table/SET_EXPAND`, !this.isHidden);
        this.isHidden = true;
        let isShowExpandButton = false;
        this.$nextTick(() => {
          // 现在控制台打印或处理这些元素
          let formContentWidth = this.formContentWidth;
          this.elFormItemElement.forEach((item) => {
            const itemWidth = item?.offsetWidth || 0 + 15;
            // eslint-disable-next-line operator-assignment
            formContentWidth = formContentWidth - itemWidth; // 15 为每个元素的margin-right值
            if (formContentWidth < itemWidth) {
              isShowExpandButton = true;
              item.classList.add('isHidden');
            }
          });
          this.isShowExpandButton = isShowExpandButton;
        });
      },
    },
  };
</script>

<style lang="scss">
  .search-form {
    &-button {
      display: inline-block;
      margin-bottom: 14px;
    }
  }
  .search-form-up .el-form {
    display: inline;
  }
  .search-form .isHidden {
    display: none;
  }
  div.search-form-up .el-form {
    display: inline;
  }
  div.search-form .isHidden {
    display: none;
  }
</style>
