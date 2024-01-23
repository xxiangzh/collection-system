<template>
  <div>
    <el-dialog title="预览" lock-scroll class="normal-dialog" :visible.sync="previewVisible" @close="handleClick('cancel')">
      <div v-loading="loading">
        <print-template isPreview :htmlData="htmlContent"></print-template>
      </div>
      <span slot="footer" class="flex-center">
        <el-button type="primary" @click="handleClick('print')">打印</el-button>
        <el-button type="primary" @click="handleClick('push')">推送</el-button>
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
    created() {
      this.init();
    },

    methods: {
      async init() {
        this.loading = true;
        const { chargeObjectId, chargeObjectName, chargeObjectType, customerId, customerType } = this.dialogData;
        this.params = {
          chargeObjectId,
          chargeObjectName,
          chargeObjectType,
          projectId: useProject().projectId,
          customerId,
          customerType,
        };
        const { contentHtml } = await fetch(this.params, 'paymentNoticePreview');
        this.htmlContent = contentHtml;
        this.loading = false;
      },
      async getNo() {
        const { no } = await fetch(this.params, 'paymentNoticeGenerate');
        this.no = no;
      },
      // paymentNoticeGenerate
      async handleClick(type) {
        switch (type) {
          case 'push':
            await this.getNo();
            // await fetch({ no: this.no }, 'paymentNoticePush');
            const { chargeObjectId, chargeObjectType, customerId, customerType, masterOwnerId } = this.dialogData;
            await fetch(
              {
                projectId: useProject().projectId,
                chargeObjectId,
                chargeObjectType,
                customerId,
                customerType,
                masterOwnerId,
              },
              'billpushsingle'
            );
            this.$message.success('推送成功');
            this.$emit('input', false);
            break;
          case 'print':
            await this.getNo();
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
