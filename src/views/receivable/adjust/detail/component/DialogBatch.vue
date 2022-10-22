<template>
  <BatchBySpaceDialog v-bind="$attrs" v-on="$listeners" @getRightTable="getRightTable" />
</template>

<script>
  import BatchBySpaceDialog from '@/components/BatchBySpaceDialog/index.vue';
  import { useProject } from '@/hooks/event/useProject';
  import Api from '../service/api';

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
      async getRightTable(value) {
        console.log(value, 1111);
        await Api.baseApi({ ...value, projectId: useProject().projectId }, 'batchAdustList');
      },
    },
  };
</script>

<style lang="scss" scoped></style>
