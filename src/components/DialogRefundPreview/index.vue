<template>
  <div>
    <el-dialog :title="dialogData.title" lock-scroll class="normal-dialog" :visible.sync="dialogData.show">
      <div v-loading="loading">
        <print-template isPreview :htmlData="htmlContent"></print-template>
      </div>
      <span v-if="realShowPrint" slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('print')">打印</el-button>
      </span>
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
      showPrint: {
        type: Boolean,
        default: true,
      },
    },
    data() {
      return {
        previewVisible: true,
        htmlContent: '',
        loading: false,
      };
    },
    computed: {
      realShowPrint() {
        return !this.loading && this.showPrint;
      },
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
      async handleClick(evName) {
        switch (evName) {
          case 'print':
            const url = this.$router.resolve({
              name: 'template',
              query: {
                autoPrint: true,
                no: this.dialogData.data.no,
                type: 'RECEIPT',
                api: 'receiptRefundPreview',
                title: '',
              },
            });
            window.open(url.href, '_blank');
            break;

          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  ::v-deep .normal-dialog .el-dialog__body {
    padding-bottom: 70px;
  }
</style>
