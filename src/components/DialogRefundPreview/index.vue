<template>
  <div>
    <el-dialog :title="dialogData.title" lock-scroll class="normal-dialog" :visible.sync="dialogData.show">
      <div v-loading="loading">
        <print-template isPreview :htmlData="htmlContent"></print-template>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import { receiptRefundPreview } from '@/api/common';
  import PrintTemplate from '@/components/PrintTemplate/index.vue';

  export default {
    name: 'preview',
    components: {
      PrintTemplate,
    },
    props: {
      dialogData: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {
        previewVisible: true,
        htmlContent: '',
        loading: false,
      };
    },
    created() {
      this.init();
    },
    methods: {
      async init() {
        this.loading = true;
        const {
          data: { contentHtml },
        } = await receiptRefundPreview({ ...this.dialogData.data });
        this.htmlContent = contentHtml;
        this.loading = false;
      },
    },
  };
</script>

<style lang="scss" scoped>
  ::v-deep .normal-dialog .el-dialog__body {
    padding-bottom: 70px;
  }
</style>
