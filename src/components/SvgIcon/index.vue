<template>
  <svg aria-hidden="true" :style="getStyle" class="svg-icon" :class="[$attrs.class]">
    <use :xlink:href="symbolId" />
  </svg>
</template>

<script>
  export default {
    name: 'SvgIcon',
    props: {
      prefix: {
        type: String,
        default: 'icon',
      },
      name: {
        type: String,
        required: true,
      },
      size: {
        type: [Number, String],
        default: 16,
      },
    },
    computed: {
      symbolId() {
        return `#${this.prefix}-${this.name}`;
      },
      getStyle() {
        let s = `${this.size}`;
        s = `${s.replace('px', '')}px`;
        return {
          width: s,
          height: s,
        };
      },
    },
  };
</script>

<style lang="scss" scoped>
  .svg-icon {
    display: inline-block;
    overflow: hidden;
    vertical-align: -0.15em;
    fill: currentColor;
  }
</style>
