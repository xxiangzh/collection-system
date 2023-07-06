<template>
  <div class="template-dom">
    <div v-if="htmlContent" id="checkPageCompleteJs" v-html="htmlContent"></div>
  </div>
</template>

<script>
  import api from '../service/api';

  export default {
    name: 'commonTemp',
    props: {
      params: {
        type: Object,
        default: () => {},
      },
      apiName: {
        type: String,
        default: '',
      },
    },
    data() {
      return {
        htmlContent: '',
      };
    },
    mounted() {
      this.getHtmlContent();
    },
    methods: {
      async getHtmlContent() {
        const { data } = await api.baseApi(this.params, this.apiName);
        this.htmlContent = data?.contentHtml ?? '暂无数据';
      },
    },
  };
</script>

<style scoped>
  .template-dom {
    margin: 0 auto;
    padding: 1.5cm 1.2cm 1.5cm 1cm;
  }
</style>
