<template>
  <router-keep-alive :include="include">
    <router-view :key="$route.path"></router-view>
  </router-keep-alive>
</template>

<script>
  import bus from './components/AppTags/bus';

  export default {
    data() {
      return {
        include: undefined,
      };
    },
    created() {
      bus.$on('tags', (msg) => {
        const arr = [];
        for (let i = 0, len = msg.length; i < len; i++) {
          msg[i].path && arr.push(msg[i].path);
        }
        this.include = arr;
      });
      this.$mainBus?.$on('tags', (msg) => {
        const arr = [];
        for (let i = 0, len = msg.length; i < len; i++) {
          msg[i].hash && arr.push(msg[i].hash.slice('1').split('?')[0]);
        }
        this.include = arr;
      });
    },
  };
</script>
