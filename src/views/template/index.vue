<template>
  <div>
    <component :is="componentName" :params="params" :apiName="apiName" />
  </div>
</template>

<script>
  import CommonTemp from './component/CommonTemp.vue';
  import CollectionTemp from './component/CollectionTemp.vue';

  export default {
    components: {
      CollectionTemp,
      CommonTemp,
    },
    data() {
      return {
        componentName: '',
        params: {},
        apiName: '',
      };
    },
    created() {
      const { apiName, params } = this.$route.query;
      this.params = params ? JSON.parse(params) : {};
      this.apiName = apiName;
      this.componentName = apiName === 'collectionRecord' ? CollectionTemp : CommonTemp;
    },
  };
</script>
