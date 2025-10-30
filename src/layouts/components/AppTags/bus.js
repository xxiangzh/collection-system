import Vue from 'vue';

// 使用 Event Bus
const bus = new Vue();

bus.$on('close_current_tags', (...args) => {
  Vue.prototype.$mainBus?.$emit('close_current_tags', ...args);
});

export default bus;
