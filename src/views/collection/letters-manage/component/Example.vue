<template>
  <div style="display: inline-block">
    <el-button size="small" type="text" @click.stop="showExampleDialog = true">
      <svg-icon name="ic_pic" size="13"></svg-icon>
      {{ `${currentExample.label}示例` }}
    </el-button>
    <!-- 示例弹窗 -->
    <el-dialog
      v-if="currentExample"
      :title="`${currentExample.label}示例`"
      :visible.sync="showExampleDialog"
      width="580px"
      lock-scroll
      class="normal-dialog"
      @close="showExampleDialog = false"
      append-to-body
    >
      <div class="example-content">
        <div class="example-tip">
          <span class="required">*</span><span class="tip">提示:</span>
          {{ currentExample.tip }}
        </div>
        <div class="example-image">
          <img :src="currentExample.imgUrl" alt="示例图片" />
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import picHj from '../images/pic_hj.png';
  import picMd from '../images/pic_md.png';
  import picYd from '../images/pic_yd.png';

  export default {
    props: {
      type: {
        type: String,
        default: '',
      },
    },
    data() {
      return {
        showExampleDialog: false,
      };
    },
    computed: {
      currentExample() {
        const typeMap = {
          LETTER_EVIDENCE: {
            label: '函件照片',
            tip: '拍照时请保持函件平整，拍照角度正对函件，函件四周留有3cm左右空白，否则可能会无法识别',
            imgUrl: picHj,
          },
          WAYBILL_EVIDENCE: {
            label: '面单照片',
            tip: '拍照时请保持面单平整，拍照角度正对面单，面单四周留有3cm左右空白，否则可能会无法识别',
            imgUrl: picMd,
          },
          TRACE_EVIDENCE: {
            label: '运单截图',
            tip: '请从“快递100-寄件列表/公务件列表-已签收”中点击详情后截图，并确保截图中的快递运单号在示例图中的位置，否则可能会无法识别',
            imgUrl: picYd,
          },
        };
        return typeMap[this.type];
      },
    },
  };
</script>

<style lang="scss" scoped>
  .example-content {
    .example-tip {
      font-size: 13px;
      color: #666666;
      line-height: 20px;
      .required {
        color: #f55023;
      }
      .tip {
        font-weight: 600;
        color: #333333;
      }
    }

    .example-image {
      margin-top: 24px;

      img {
        width: 100%;
        height: auto;
      }
    }
  }
</style>
