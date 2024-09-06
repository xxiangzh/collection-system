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
      <span v-if="realShowPrint" slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('print')">打印</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  import { receiptPreview } from '@/api/common';
  import PrintTemplate from '@/components/PrintTemplate/index.vue';
  import Api from '../service/api';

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
        } = await receiptPreview({ ...this.dialogData.data });
        this.htmlContent = contentHtml;
        this.loading = false;
      },
      async handleClick(evName) {
        switch (evName) {
          case 'print':
            const res = await Api.baseApi({ ...this.dialogData.data }, 'receiptPage');
            const value = res?.data?.records?.[0] ?? { ...this.dialogData.data };
            const url = this.$router.resolve({
              name: 'template',
              query: {
                autoPrint: true,
                no: value.no,
                type: 'RECEIPT',
                title: `电子收据${`+${value?.projectName}` || ''}${`${value?.customerName}` || ''}${`+${value?.no}` || ''}${
                  `+${value?.createTime}` || ''
                }`,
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
  .receipt-preview-dialog {
    ::v-deep .el-dialog__body {
      padding-bottom: 80px;
    }
  }
</style>
