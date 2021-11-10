<template>
  <div class="content" :style="{ padding: $route.meta.isHiddenTitle ? '0px' : '15px 15px 0 15px' }">
    <transition name="fade-transform" mode="out-in">
      <keep-alive>
        <router-view class="router-component" v-if="$route.meta.keepAlive" />
      </keep-alive>
    </transition>
    <transition name="fade-transform" mode="out-in">
      <router-view v-if="!$route.meta.keepAlive" class="router-component" />
    </transition>
  </div>
</template>

<script>
  export default {
    data() {
      return {
        isHiddenTitle: false,
      };
    },
    watch: {
      $route: {
        handler(route) {
          this.isHiddenTitle = route.meta.isHiddenTitle;
        },
      },
    },
  };
</script>
