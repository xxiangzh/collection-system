<template>
  <div>
    <el-dialog
      :title="dialogData.title || '预览'"
      lock-scroll
      class="normal-dialog receipt-preview-dialog"
      :visible.sync="dialogData.show"
      append-to-body
    >
      <div v-loading="loading">
        <print-template isPreview :htmlData="htmlContent"></print-template>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import { receiptPreview } from '@/api/common';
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
        } = await receiptPreview({ ...this.dialogData.data });
        this.htmlContent = contentHtml;
        this.loading = false;
      },
    },
  };
</script>

<style lang="scss" scoped>
  .receipt-preview-dialog {
    ::v-deep .el-dialog__body {
      padding-bottom: 80px;
    }
  }
</style>
