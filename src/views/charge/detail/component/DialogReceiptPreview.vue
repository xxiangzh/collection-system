<template>
  <div>
    <el-dialog
      title="预览"
      lock-scroll
      class="normal-dialog receipt-preview-dialog"
      :visible.sync="dialogData.show"
      append-to-body
    >
      <div style="position: relative">
        <span :class="['ic_leftarrow', { disabled: curIndex === 0 }]" @click="load(curIndex - 1)">
          <svg-icon name="ic_leftarrow" size="34"></svg-icon>
        </span>
        <div v-loading="loading" style="margin: 0 15px">
          <print-template isPreview :htmlData="htmlContent"></print-template>
        </div>
        <span :class="['ic_rightarrow', { disabled: curIndex === previewList.length - 1 }]" @click="load(curIndex + 1)">
          <svg-icon name="ic_rightarrow" size="34"></svg-icon>
        </span>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="handleClick('cancel')">取消</el-button>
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
    },

    data() {
      return {
        previewVisible: true,
        htmlContent: '',
        loading: false,
        previewList: [],
        curIndex: 0,
      };
    },

    created() {
      this.init();
    },

    methods: {
      async init() {
        const { data } = await Api.baseApi({ serialNo: this.dialogData.data.serialNo }, 'queryReceiptBySerialNo');
        this.previewList = data?.reverse();
        this.load();
      },
      async load(index = 0) {
        if (index < 0 || index >= this.previewList.length) return;
        this.curIndex = index;
        this.loading = true;
        const {
          data: { contentHtml },
        } = await receiptPreview({ ...this.previewList[index], type: 'RECEIPT' });
        this.htmlContent = contentHtml;
        this.loading = false;
      },
      handleClick(evName) {
        switch (evName) {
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

<style lang="scss" scoped>
  .receipt-preview-dialog {
    ::v-deep .el-dialog__body {
      padding-bottom: 80px;
    }
  }
  .ic_leftarrow,
  .ic_rightarrow {
    position: absolute;
    top: 50%;
    cursor: pointer;
    user-select: none;
    &.disabled {
      cursor: not-allowed;
      opacity: 0.5;
    }
  }
  .ic_leftarrow {
    left: 0;
    transform: translate(-26px, -50%);
  }
  .ic_rightarrow {
    right: 0;
    transform: translate(26px, -50%);
  }
</style>
