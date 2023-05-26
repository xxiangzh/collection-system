<template>
  <div>
    <el-dialog
      title="合并通知单预览"
      lock-scroll
      class="normal-dialog"
      :visible.sync="previewVisible"
      @close="handleClick('cancel')"
    >
      <div v-loading="loading">
        <print-template ref="printTemplate" isPreview :htmlData="previewData.contentHtml"></print-template>
      </div>
      <span slot="footer" class="flex-center">
        <el-button type="primary" @click="handleClick('print')">确认打印</el-button>
        <el-button @click="handleClick('cancel')">取 消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  import Api from '../service/api';
  import PrintTemplate from '@/components/PrintTemplate/index.vue';

  export default {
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
        previewData: {},
        formData: {
          data: {},
        },
        cacheSessionKey: `MERGE_PRINT_${Date.now()}`,
      };
    },
    created() {
      this.init();
    },

    methods: {
      // 初始化预览 html
      async init() {
        this.loading = true;
        const { data } = await Api.baseApi(this.dialogData.params, 'combinedpreview');
        this.previewData = data;
        this.initContenteditable();
        this.loading = false;
      },
      // 初始化相应的可编辑字段
      initContenteditable() {
        this.$nextTick(() => {
          const registerEditor = (el, field) => {
            const elm = el?.querySelector(`.${field}`);
            if (elm) {
              const vm = this;
              elm.contentEditable = true;
              vm.formData.data[field] = elm.innerText;
              // 失焦时处理为文本
              elm.addEventListener('blur', function () {
                const text = this.innerText;
                this.innerHTML = text;
                vm.formData.data[field] = text;
              });
            }
          };
          const el = this.$refs.printTemplate?.$el;
          registerEditor(el, 'customerName'); // 客户名称
          registerEditor(el, 'subRemark'); // 说明
        });
      },
      async handleClick(type) {
        switch (type) {
          case 'print':
            if (!this.formData.data.customerName) return this.$message.warning('请输入客户名称');
            await Api.baseApi(
              {
                customerInfo: this.formData.data.subRemark,
                customerName: this.formData.data.customerName,
                no: this.previewData.no,
              },
              'modifycombinednotice'
            );
            // 打印内容存到 session 然后把 sessionKey 传过去取出打印
            const htmlContent =
              this.$el.querySelector('#checkPageCompleteJs')?.innerHTML ?? this.$el.querySelector('.printArea')?.outerHTML;
            sessionStorage.setItem(this.cacheSessionKey, htmlContent);
            const url = this.$router.resolve({
              name: 'template',
              query: {
                title: '合并通知单打印',
                cacheSessionKey: this.cacheSessionKey,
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
    beforeDestroy() {
      sessionStorage.removeItem(this.cacheSessionKey);
    },
  };
</script>
