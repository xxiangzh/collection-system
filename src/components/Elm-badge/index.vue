<template>
  <div class="elm-badge">
    <span
      :style="{
        background,
      }"
    ></span
    >{{ text }}
  </div>
</template>

<script>
  export default {
    props: {
      status: {
        type: String,
      },
      text: {
        type: String,
      },
    },
    computed: {
      background() {
        switch (this.status) {
          case 'success':
            return '#26BDB7';
          case 'error':
            return '#F55023';
          case 'warning':
            return '#ECB551';
          case 'primary':
            return '#2D73DA';
          default:
            return '#9DA1AA';
        }
      },
    },
  };
</script>

<style scoped lang="scss">
  .elm-badge {
    color: #5d5f64;
    font-size: 14px;
    display: flex;
    align-items: center;
    span {
      display: inline-block;
      width: 8px;
      height: 8px;
      border-radius: 100px;
      margin-right: 5px;
    }
  }
</style>
