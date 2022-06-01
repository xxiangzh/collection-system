<template>
  <div class="print-template-dom">
    <div v-if="htmlContent" id="checkPageCompleteJs" v-html="htmlContent"></div>
    <el-empty v-else description="暂无数据"></el-empty>
    <!-- <div class="printArea" style="margin-top: 10px; height: auto">
      <div class="container-fluid receipt-box">
        <div class="TopHead">
          <div class="receipt-title" style="height: 80px">
            <div class="receipt-left">
              <div class="eleproLogo">
                <img
                  style="max-width: 150px; max-height: 60px; margin-bottom: 8px; display: block"
                  src="http://sf.test.zanjiahao.com/uploads/avatar/fca9d530c1eaf388e14c90711ce09626.png"
                />
              </div>

              <div>
                <span>收款日期：<span class="collectionTime">2021-09-08</span></span>
              </div>
            </div>

            <div class="elereceipt-center">
              <div class="elereceipt-mode" style="margin-top: -12px; line-height: 28px"> 金莎雅苑电子收据</div>

              <div style="margin-top: 20px">
                <span>分享时间: <span class="sharingTime">2021-11-30 09:25:28</span></span>
              </div>
            </div>

            <div class="receipt-right" style="right: 10px">
              <div class="eleNumber ff3333"
                >No.<span class="ff3333">2021091700000001</span><span class="pipelineNum ff3333"></span>
              </div>

              <div style="text-align: right; margin-bottom: -2px">
                <span>打印时间：<span class="printTime">2022-01-04 13:39:27</span></span>
              </div>
            </div>
          </div>
        </div>

        <table class="table-box receipt-table" cellpadding="0" cellspacing="0">
          <thead class="text-center ellipsis">
            <tr>
              <td>房屋</td>

              <td class="roomName">1单元10602</td>

              <td class="w-115">客户名称</td>

              <td colspan="4" class="customerName">黄爱平</td>

              <td>托收账号</td>

              <td colspan="2" class="pay_cardNo"></td>

              <td style="width: 60px">面积(m²)</td>

              <td class="area" style="width: 60px">38.16</td>
            </tr>

            <tr>
              <td>收款方式</td>

              <td class="payType">抵扣</td>

              <td class="w-115">开立时间</td>

              <td colspan="4" class="pay_cardNo">2021-09-17 09:50:03</td>

              <td>开立人</td>

              <td class="area" colspan="2">www</td>

              <td style="width: 60px"></td>

              <td style="width: 60px"></td>
            </tr>

            <tr>
              <td rowspan="2" class="w-115">收费项目</td>

              <td rowspan="2">收费时段</td>

              <td rowspan="2">计费用量</td>

              <td colspan="3">单价</td>

              <td rowspan="2">本月实收</td>

              <td rowspan="2">实收往欠</td>

              <td rowspan="2">下月预收</td>

              <td rowspan="2">本次实收</td>

              <td rowspan="2">上次读数</td>

              <td rowspan="2">本次读数</td>
            </tr>

            <tr class="jt">
              <td>阶梯1</td>

              <td>阶梯2</td>

              <td>阶梯3</td>
            </tr>
          </thead>

          <tbody class="text-center ellipsis">
            <tr>
              <td>居民用水</td>

              <td>202012</td>

              <td>0.00</td>

              <td>3.3400</td>

              <td>0.0000</td>

              <td>0.0000</td>

              <td></td>

              <td>50.00</td>

              <td></td>

              <td>50.00</td>

              <td>10042.00</td>

              <td>0.00</td>
            </tr>

            <tr class="td-no-rb">
              <td></td>

              <td></td>

              <td></td>

              <td colspan="3"></td>

              <td></td>

              <td></td>

              <td></td>

              <td></td>

              <td colspan="2" rowspan="6" class="shoufei">
                <p><span class="fr_mg_l">实收本月:</span><span class="fr_mg_r total_receive_fee">0.00</span></p>

                <p><span class="fr_mg_l">实收欠费:</span><span class="fr_mg_r total_arrears_fee">50.00</span> </p>

                <p><span class="fr_mg_l">往月结转:</span><span class="fr_mg_r total_rest_fee">0.00</span></p>

                <p><span class="fr_mg_l">预收下月:</span><span class="fr_mg_r total_pre_receive">0.00</span></p>

                <p><span class="fr_mg_l">本月违约金:</span><span class="fr_mg_r total_new_pently_fee">0.00</span> </p>

                <p><span class="fr_mg_l">往月违约金:</span><span class="fr_mg_r last_own_fee">0.00</span></p>
              </td>
            </tr>

            <tr class="td-no-rb">
              <td></td>

              <td></td>

              <td></td>

              <td colspan="3"></td>

              <td></td>

              <td></td>

              <td></td>

              <td></td>
            </tr>

            <tr class="td-no-rb">
              <td></td>

              <td></td>

              <td></td>

              <td colspan="3"></td>

              <td></td>

              <td></td>

              <td></td>

              <td></td>
            </tr>

            <tr class="td-no-rb">
              <td></td>

              <td></td>

              <td></td>

              <td colspan="3"></td>

              <td></td>

              <td></td>

              <td></td>

              <td></td>
            </tr>

            <tr class="td-no-rb">
              <td></td>

              <td></td>

              <td></td>

              <td colspan="3"></td>

              <td></td>

              <td></td>

              <td></td>

              <td></td>
            </tr>

            <tr class="td-no-rb">
              <td></td>

              <td></td>

              <td></td>

              <td colspan="3"></td>

              <td></td>

              <td></td>

              <td></td>

              <td></td>
            </tr>
          </tbody>

          <tbody class="completetb">
            <tr class="hidden splitTips" style="display: none"></tr>

            <tr class="fw_b">
              <td class="text-center">应缴总计</td>

              <td colspan="9">大写：<span class="yingshou_zongji_zh">伍拾元整</span></td>

              <td colspan="2">（小写）:￥<span class="yingshou_zongji">50.00</span></td>
            </tr>

            <tr style="height: 60px">
              <td class="text-center">说明</td>

              <td colspan="11" class="subRemark">
                <span></span>

                <span class="explainRemark" style="word-break: break-all"> </span>
              </td>
            </tr>
          </tbody>
        </table>

        <div style="margin-top: 10px">
          <span>防伪代码:</span>

          <span class="antiCode"> $1$/Zh1wd47$v3MOsVe83yaTA.m/4y/5B/ </span>
        </div>
      </div>

      <div class="receipt-seal">
        <img
          src="http://sf.test.zanjiahao.com/uploads/avatar/a60d12c0ae34823c044f4d59dc81507e.png"
          alt="印章logo"
          style="max-width: 40mm; max-height: 40mm"
        />
      </div>

      <div>
        <div style="text-align: center; position: relative">
          <h2><span style="display: block">限额伍仟元整，超出无效</span></h2>

          <div style="top: -30px; right: 50px; position: absolute">
            <img
              class="qrcodeImg"
              src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMQAAADEAQMAAAD6aBwoAAAABlBMVEX///8AAABVwtN+AAABsklEQVRYhe2XUW7DMAxDdQPe/5a6AWdSXrruWwT6UScNGr8AtixKsqu+7cMbyUZVVxPE7QiQ8+w+EOBBtyNB2H2mwENEoc9SBHU6IRuPrUFyRi1hfdQp4hWV52Qx+X+tt4gE8dbetLNHZhbUDc/iTfV75PiK57o2Ql8wQeCR3SUtnumgM0QhpciS485drxlsEo3d8yoGRXEniCzD/WvHMUNknaJKU9ETeCSyS6rnrbWoNrcT5IwuJerS/Ufyq4S3ZtxAhiMgQMoCtBalfk+pA0TuUp2Y+IV+jJBW7Hoazkx8HLdL1E0nokJd1gli81T8NLZKe/9KfpXAEaU3KvFhOvaJ15E3R0zRZYJQNQ8OqpJO/tTGVaKs6uWU/6j6hAhRbpCtVbcSPhlpl1gTNQGFW2ZDxFtIS1DWPqlvl8wuWKWCjmQVww6Qu3m07lVmrcoAsYn2mDKFckZFiPdzzkiOruaT+naJvVc+RmhD7K1kBYhe6PHtv3KuCJDZ0LMmFWHyU4Kw5xQh3etUyRyhSzonkAGkyD27uv91mlgmE1w+WOqI7MIRIFYIJm7fj1+75Ns+uP0Am01OQt28yQwAAAAASUVORK5CYII="
              style="width: 60px; height: 60px"
            />

            <div style="text-align: center">物业校验收据</div>
          </div>
        </div>
      </div>
    </div> -->
  </div>
</template>

<script>
  import { receiptPreview, paymentNoticePreview } from '@/api/common';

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
        },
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
        const { no, type, title = '未命名', autoPrint = false, api = 'receiptPreview' } = this.$route.query;
        document.title = title;
        console.log(this.apiList[api], 'apiList');
        try {
          const { data } = await this.apiList[api]({ no, type });
          this.htmlContent = data?.contentHtml;
          if (autoPrint) {
            setTimeout(() => {
              window.print();
              window.close();
            }, 500);
          }
        } catch (error) {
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
