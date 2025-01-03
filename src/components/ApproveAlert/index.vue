<template>
  <div v-show="false">{{ code }}审核中{{ codes }}，去查看</div>
</template>

<script>
  export default {
    props: {
      code: {
        type: String,
        default: '',
      },
      codes: {
        type: Array,
        default: () => [],
      },
    },
  };
</script>

<style></style>
