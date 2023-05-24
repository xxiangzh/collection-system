<template>
  <div class="print-template-dom">
    <div v-loading="loading">
      <div v-if="htmlContent" id="checkPageCompleteJs" v-html="htmlContent"></div>
      <el-empty v-else description="暂无数据"></el-empty>
    </div>
  </div>
</template>

<script>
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
      };
    },
    mounted() {
      this.init();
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
                window.close();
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
    },
  };
</script>
<style lang="scss">
  @import './common.scss';
</style>
