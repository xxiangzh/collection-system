<template>
  <div class="custom-div">
    <slot></slot>
    <div v-if="disabled" class="overlay"></div>
  </div>
</template>

<script>
  export default {
    props: {
      disabled: Boolean,
    },
  };
</script>

<style lang="scss" scoped>
  .custom-div {
    position: relative;
    .overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      cursor: not-allowed;
    }
  }
</style>
