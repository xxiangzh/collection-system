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
    receiptRefundPreview,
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
          receiptRefundPreview,
        },
        loading: false,
      };
    },
    mounted() {
      this.init();
    },
    watch: {
      htmlData(val) {
        this.setHtmlContent(val);
      },
    },
    methods: {
      async init() {
        if (this.isPreview) {
          // 预览模式
          await this.setHtmlContent(this.htmlData);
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
                  await this.setHtmlContent(htmlStr);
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
              await this.setHtmlContent(htmlStr);
              this.loading = false;
              setTimeout(() => {
                window.print();
                // window.close();
              }, 500);
            }
          } else if (cacheSessionKey) {
            // 支持从 session 中取出打印
            await this.setHtmlContent(sessionStorage.getItem(cacheSessionKey));
            this.loading = false;
            setTimeout(() => {
              window.print();
              window.close();
            }, 500);
          } else {
            const { data } = await this.apiList[api]({ no, type });
            await this.setHtmlContent(data?.contentHtml);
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
      setHtmlContent(val) {
        this.htmlContent = val;
        return new Promise((resolve) => {
          const delayFn = (fn) => {
            setTimeout(async () => {
              try {
                await fn();
                resolve();
              } catch (error) {
                resolve();
              }
            }, 500);
          };
          if (this.isPreview) {
            delayFn(this.canvasSeal);
          } else if (this.$route.query?.type === 'RECEIPT' && this.$route.query?.autoPrint) {
            delayFn(this.canvasAll);
          } else {
            resolve();
          }
        });
      },
      async canvasSeal() {
        const node = document.querySelector('#checkPageCompleteJs');
        const img = node && node.querySelector('.receipt-seal img');
        if (!img) return;
        try {
          const canvas = await htmlToImage.toCanvas(img, {
            quality: 1,
            pixelRatio: 3,
            backgroundColor: '#ffffff00',
            cacheBust: true,
          });
          canvas.style.width = `${img.width}px`;
          canvas.style.height = `${img.height}px`;
          img.parentElement.appendChild(canvas);
          img.parentElement.removeChild(img);
        } catch (error) {
          console.log(error);
        }
      },
      async canvasAll() {
        // 打印容器
        const dom = document.querySelector('.print-template-dom');
        // 模板内容
        const node = document.querySelector('#checkPageCompleteJs');
        try {
          // a4 纸长度 210mm 打印默认边距 10mm 需要纸长度 - 边距生成的图片打印时才不会变形
          dom.style.width = 'calc(210mm - 20mm)';

          // Array.from(node.querySelectorAll('img')).forEach((img) => {
          //   if (img.src?.includes('bop-charge')) {
          //     img.parentElement.removeChild(img);
          //   }
          // });

          const printAreaArray = Array.from(node.querySelectorAll('.printArea'));
          const containerArray = await Promise.all(
            printAreaArray.map(async (printArea, index) => {
              const table = printArea.querySelector('.receipt-table');
              if (table?.clientWidth > dom.clientWidth - 20) {
                dom.style.width = `${table.clientWidth + 20}px`;
              }
              const container = document.createElement('div');
              if (index !== printAreaArray.length - 1) {
                container.style.pageBreakAfter = 'always';
              }

              printArea.style.paddingBottom = '100px';
              const [canvas /* , dataUrl */] = await Promise.all([
                htmlToImage.toCanvas(printArea, { quality: 1, pixelRatio: 3, backgroundColor: '#fff', cacheBust: true }),
                // htmlToImage.toJpeg(printArea, { quality: 1, pixelRatio: 3, backgroundColor: '#fff',cacheBust:true }),
              ]);

              canvas.style.width = `${printArea.clientWidth}px`;
              canvas.style.height = `${(printArea.clientWidth / canvas.width) * canvas.height}px`;
              container.appendChild(canvas);

              // const img = new Image();
              // img.style.width = '100%';
              // // img.style.display = 'none';
              // img.src = dataUrl;
              // container.appendChild(img);

              return container;
            })
          );

          node.innerHTML = '';
          containerArray.forEach((container) => {
            node.appendChild(container);
          });
        } catch (error) {
          console.error(error);
          dom.style.width = 'inherit';
        }
      },
    },
  };
</script>
<style lang="scss">
  @import './common.scss';
</style>
<style lang="scss" scoped>
  .print-template-dom {
    user-select: none !important;
    pointer-events: none !important;

    -webkit-user-drag: none; /* For Webkit-based browsers like Safari and Chrome */
    -moz-user-drag: none; /* For Firefox */
    -ms-user-drag: none; /* For Edge */
    user-drag: none; /* Standard property */
  }
</style>
