<template>
  <div class="print-template-dom">
    <div v-loading="loading">
      <div v-if="htmlContent" id="checkPageCompleteJs" v-html="htmlContent"></div>
      <el-empty v-else description="暂无数据"></el-empty>
    </div>
  </div>
</template>

<script>
  import * as htmlToImage from 'html-to-image';
  import {
    receiptPreview,
    paymentNoticePreview,
    receiptBatchPreview,
    normalNoticeBatchPrint,
    contractNoticeBatchPrint,
  } from '@/api/common';

  export default {
    name: 'PrintTemplate',
    props: {
      isPreview: {
        type: Boolean,
        default: false,
      },
      htmlData: {
        type: String,
        default: '',
      },
    },
    data() {
      return {
        htmlContent: '',
        apiList: {
          receiptPreview,
          paymentNoticePreview,
          receiptBatchPreview,
          normalNoticeBatchPrint,
          contractNoticeBatchPrint,
        },
        loading: false,
        originPrint: null,
      };
    },
    mounted() {
      this.initPrint();

      this.init();
    },
    beforeDestroy() {
      document.removeEventListener('keydown', this.keydownListener);
      if (this.originPrint) {
        window.print = this.originPrint;
      }
    },
    watch: {
      htmlData(val) {
        this.htmlContent = val;
      },
    },
    methods: {
      async init() {
        if (this.isPreview) {
          // 预览模式
          this.htmlContent = this.htmlData;
          return;
        }
        const {
          no,
          type,
          params,
          title = '未命名',
          autoPrint = false,
          api = 'receiptPreview',
          batchPrint,
          cacheSessionKey,
        } = this.$route.query;
        document.title = title;
        try {
          this.loading = true;
          if (batchPrint) {
            const { data } = await this.apiList[api](
              { ...JSON.parse(params), type },
              {
                timeout: ['normalNoticeBatchPrint', 'contractNoticeBatchPrint'].includes(api) ? 0 : 180 * 1000,
                retry: 0,
              }
            );
            let htmlStr = '';
            let errorNo = '';
            data.forEach((item) => {
              if (`${item.code}` === '1') {
                errorNo += `${item.no} `;
              } else {
                htmlStr += `${item.contentHtml}<div style="page-break-after:always"></div>`;
              }
            });
            if (errorNo) {
              this.$confirm(`${errorNo}编号单据获取失败，是否继续打印？`, '提示', {
                confirmButtonText: '继续打印',
                cancelButtonText: '取消',
                type: 'warning',
              })
                .then(async () => {
                  this.htmlContent = htmlStr;
                  this.loading = false;
                  setTimeout(() => {
                    window.print();
                    window.close();
                  }, 500);
                })
                .catch(() => {
                  window.close();
                });
            } else {
              this.loading = false;
              this.htmlContent = htmlStr;
              setTimeout(() => {
                window.print();
                // window.close();
              }, 500);
            }
          } else if (cacheSessionKey) {
            // 支持从 session 中取出打印
            this.htmlContent = sessionStorage.getItem(cacheSessionKey);
            this.loading = false;
            setTimeout(() => {
              window.print();
              window.close();
            }, 500);
          } else {
            const { data } = await this.apiList[api]({ no, type });
            this.htmlContent = data?.contentHtml;
            this.loading = false;
            if (autoPrint) {
              setTimeout(() => {
                window.print();
                if (type === 'RECEIPT') window.localStorage.setItem('isPrint', true);
                // window.close();
              }, 500);
            }
          }
        } catch (error) {
          this.loading = false;
          if (!batchPrint && type === 'RECEIPT') window.localStorage.setItem('isPrint', true);
        }
      },
      keydownListener(event) {
        if (event.ctrlKey && event.key === 'p') {
          event.preventDefault();
          window.print();
        }
      },
      initPrint() {
        // ctrl p 监听
        document.addEventListener('keydown', this.keydownListener);
        this.originPrint = window.print.bind(window);
        window.print = async () => {
          // 打印容器
          const dom = document.querySelector('.print-template-dom');
          // 模板内容
          const node = document.querySelector('#checkPageCompleteJs');
          let image = null;
          const beforePrint = async () => {
            // a4 纸长度 210mm 打印默认边距 10mm 需要纸长度 - 边距生成的图片打印时才不会变形
            dom.style.width = 'calc(210mm - 20mm)';
            node.style.paddingBottom = '100px';
            // Array.from(node.querySelectorAll('img')).forEach((img) => {
            //   if (img.src?.includes('bop-core')) {
            //     img.parentElement.removeChild(img);
            //   }
            // });
            try {
              const dataUrl = await htmlToImage.toJpeg(node, { quality: 1, pixelRatio: 3, backgroundColor: '#fff' });
              const img = new Image();
              img.style.width = '100%';
              img.src = dataUrl;
              dom.appendChild(img);
              image = img;

              // 恢复宽度以自适应其他纸张大小
              dom.style.width = 'inherit';
              node.style.display = 'none';
            } catch (error) {
              dom.style.width = 'inherit';
              throw new Error(error);
            }
          };
          const afterPrint = () => {
            node.style.display = 'block';
            image && dom.removeChild(image);
          };

          try {
            await beforePrint();
          } catch (error) {
            console.error(error);
          }
          setTimeout(() => {
            this.originPrint();
            afterPrint();
          }, 500);
        };
      },
    },
  };
</script>
<style lang="scss">
  @import './common.scss';
</style>
<style lang="scss" scoped>
  .print-template-dom ::v-deep img {
    user-select: none !important;
    pointer-events: none !important;

    -webkit-user-drag: none; /* For Webkit-based browsers like Safari and Chrome */
    -moz-user-drag: none; /* For Firefox */
    -ms-user-drag: none; /* For Edge */
    user-drag: none; /* Standard property */
  }
</style>
