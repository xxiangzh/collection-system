<template>
  <BatchBySpaceDialog v-bind="$attrs" v-on="$listeners" @getRightTable="getRightTable" />
</template>

<script>
  import BatchBySpaceDialog from '@/components/BatchBySpaceDialog/index.vue';

  export default {
    name: 'DialogForm',
    components: {
      BatchBySpaceDialog,
    },
    props: {},

    data() {
      return {};
    },
    methods: {
      getRightTable(value) {
        console.log(value);
      },
    },
  };
</script>

<style lang="scss" scoped></style>
