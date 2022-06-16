<template>
  <div>
    <el-dialog title="预览" lock-scroll class="normal-dialog" :visible.sync="previewVisible" @close="handleClick('cancel')">
      <div v-loading="loading">
        <print-template isPreview :htmlData="htmlContent"></print-template>
      </div>
      <span slot="footer" class="flex-center">
        <el-button type="primary" :disabled="!isDisabled" @click="handleClick('generate')">生成缴费通知单</el-button>
        <el-button type="primary" :disabled="isDisabled" @click="handleClick('print')">打印</el-button>
        <el-button type="primary" :disabled="isDisabled" @click="handleClick('push')">推送</el-button>
        <el-button @click="handleClick('cancel')">取 消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  import { fetch } from '../service/interactors';
  import { useProject } from '@/hooks/event/useProject';
  // import { formatTime } from '@/utils/util.js';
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
        params: { 1: 1 },
        no: '',
      };
    },
    computed: {
      isDisabled() {
        return !this.no;
      },
    },

    created() {
      this.init();
    },

    methods: {
      async init() {
        this.loading = true;
        const { chargeObjectId, chargeObjectName, chargeObjectType } = this.dialogData;
        this.params = {
          chargeObjectId,
          chargeObjectName,
          chargeObjectType,
          projectId: useProject().projectId,
        };
        const { contentHtml } = await fetch(this.params, 'paymentNoticePreview');
        this.htmlContent = contentHtml;
        this.loading = false;
      },
      // paymentNoticeGenerate
      async handleClick(type) {
        switch (type) {
          case 'generate':
            const { no } = await fetch(this.params, 'paymentNoticeGenerate');
            this.no = no;
            this.$message.success('生成成功');
            // this.$emit('input', false);
            break;
          case 'push':
            await fetch({ no: this.no }, 'paymentNoticePush');
            this.$message.success('推送成功');
            this.$emit('input', false);
            break;
          case 'print':
            const url = this.$router.resolve({
              name: 'template',
              query: {
                no: this.no,
                type: 'PAYMENT_NOTICE',
                title: '收费通知单打印',
                // api: 'paymentNoticePreview',
                // title: `收费通知单${`+${this.dialogData?.projectName}` || ''}${`+${this.dialogData?.customerName}` || ''}${
                //   `+${this.dialogData?.paymentNoticeNo}` || ''
                // }${`+${formatTime(this.dialogData.orderDate, '{y}-{m}-{d}')}` || ''}`,
                autoPrint: true,
              },
            });
            window.open(url.href, '_blank');
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped></style>
