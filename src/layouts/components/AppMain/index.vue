<template>
  <div class="content">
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
