<template>
  <div class="print-template-dom">
    <div v-loading="loading">
      <div v-if="htmlContent" id="checkPageCompleteJs" v-html="htmlContent"></div>
      <!-- <div>
      <div v-for="(item, index) in 100" :key="index">
        <div class="printArea" style="page-break-after: always">
          <div class="container-fluid receipt-box" style="margin-top: 2px">
            <header class="TopHead">
              <div class="receipt-title">
                <div class="receipt-left">
                  <div>客户代码：<span class="customerID">{customerID}</span></div>
                  <div class="eleproLogo">
                    <img
                      style="max-width: 150px; max-height: 60px; margin-bottom: 8px; display: block"
                      src="https://bop-charge.oss-cn-shenzhen.aliyuncs.com/0/receiptlogo/5f95f7189df1484c8603feee9f3286dc20220412.png"
                    />
                  </div>
                  <div> 房屋编号：<span class="loudongName">{buildFloorRoom}</span> </div>
                </div>
                <div class="receipt-center">
                  <div class="receipt-name proName">{projectName}</div>
                  <div class="receipt-mode"> <span class="monthTitle">{monthTitle}</span>收费通知单 </div>
                  <div>打印时间：<span class="printTime">{printTime}</span></div>
                </div>
                <div class="receipt-right noticeWarpper1 configImg" style="right: 105px; text-align: center; display: block">
                  <img class="qrcodeImg noticeImg1" style="width: 57px; height: 57px; margin-bottom: 5px" />
                  <div class="noticeImgName1" style="text-align: center; width: 84px"> 公众号付款 </div>
                </div>
                <div class="receipt-right noticeWarpper2 configImg" style="right: 20px; text-align: center; display: block">
                  <img class="signingcodeImg noticeImg2" style="width: 57px; height: 57px; margin-bottom: 5px" />
                  <div class="noticeImgName2" style="text-align: center; width: 84px"> APP下载 </div>
                </div>
              </div>
            </header>
            <table class="table-box receipt-table" cellpadding="0" cellspacing="0">
              <thead class="text-center ellipsis">
                <tr>
                  <td class="w-115">客户名称</td>
                  <td colspan="5" class="customerName">{customerName}</td>
                  <td>托收账号</td>
                  <td class="pay_cardNo"></td>
                  <td></td>
                  <td></td>
                  <td style="width: 70px">面积(m²)</td>
                  <td class="area" style="width: 70px">{buildArea}</td>
                </tr>
                <tr>
                  <td rowspan="2" class="w-115">收费项目</td>
                  <td rowspan="2">收费时段</td>
                  <td rowspan="2">计费用量</td>
                  <td colspan="3">单价</td>
                  <td rowspan="2">本月费用</td>
                  <td rowspan="2">往月欠款</td>
                  <td rowspan="2">往月结转</td>
                  <td rowspan="2">本月应缴</td>
                  <td rowspan="2">上次读数</td>
                  <td rowspan="2">本次读数</td>
                </tr>
                <tr class="jt">
                  <td>阶梯1</td>
                  <td>阶梯2</td>
                  <td>阶梯3</td>
                </tr>
              </thead>
              <tbody class="text-right ellipsis">
                {能耗缴费}
                <tr class="infomations jieti">
                  <td></td>
                  <td></td>
                  <td></td>
                  <td colspan="3"></td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr class="infomations jieti" style="border-bottom: 1px solid rgb(0, 0, 0)">
                  <td></td>
                  <td></td>
                  <td></td>
                  <td colspan="3"></td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                {非能耗缴费}
              </tbody>
              <tbody>
                <tr class="hidden splitTips" style="display: none"></tr>
                <tr class="fw_b">
                  <td class="text-center">应缴总计</td>
                  <td colspan="9" style="text-align: left">
                    大写：<span class="yingshou_zongji_zh">{totalAmountDigitToChinese}</span>
                  </td>
                  <td colspan="2" style="text-align: left"> （小写）:￥{totalAmount}<span class="yingshou_zongji"></span> </td>
                </tr>
                <tr style="height: 60px">
                  <td class="text-center">说明</td>
                  <td colspan="11" class="subRemark">
                    <span></span>
                    <span class="explainRemark"></span>
                  </td>
                </tr>
              </tbody>
            </table>
            <div class="receipt-title">
              <div class="describe" style="float: left; margin-right: 220px; position: absolute">
                自2021年1月起，我司将逐步停发纸质收费通知单，请您关注微信公众号或者下载APP获取账单详情。
              </div>
              <div class="noticeWarpper3 configImg" style="right: 105px; position: absolute; text-align: center; display: block">
                <img class="qrcodeImg noticeImg3" style="width: 70px; height: 70px" />
                <div class="noticeImgName3" style="text-align: center; width: 84px"> 托收签约 </div>
              </div>
              <div class="configImg" style="right: 20px; position: absolute; text-align: center; display: block">
                <img class="noticeImg4" style="width: 70px; height: 70px" />
                <div class="noticeImgName4" style="text-align: center; width: 84px"> 扫码付款 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div> -->

      <el-empty v-else description="暂无数据"></el-empty>
    </div>
  </div>
</template>

<script>
  import { receiptPreview, paymentNoticePreview, receiptBatchPreview } from '@/api/common';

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
        const { no, type, params, title = '未命名', autoPrint = false, api = 'receiptPreview', batchPrint } = this.$route.query;
        document.title = title;
        try {
          this.loading = true;
          if (batchPrint) {
            const { data } = await this.apiList[api](
              { ...JSON.parse(params), type },
              {
                timeout: 180 * 1000,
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
          } else {
            const { data } = await this.apiList[api]({ no, type });
            this.htmlContent = data?.contentHtml;
            this.loading = false;
            if (autoPrint) {
              setTimeout(() => {
                window.print();
                // window.close();
              }, 500);
            }
          }
        } catch (error) {
          this.loading = false;
          // setTimeout(() => {
          //   window.close();
          // }, 1000);
        }
      },
    },
  };
</script>
<style lang="scss">
  @import './common.scss';
</style>
