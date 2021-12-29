<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="550px"
    @close="handleClick('cancel')"
  >
    <div class="dialog_body" ref="codeRef">
      <div class="dialog_body_firstTitle">扫码查询账单缴费</div>
      <div class="dialog_body_secondTitle">{{ updateRow.projectName }}</div>
      <div class="dialog_body_code">
        <vue-qr :logoSrc="logoSrc" :text="updateRow.code_url || '暂无信息'" :size="200" :margin="10"></vue-qr>
      </div>
      <div class="dialog_body_tip"> 请使用微信、支付宝或田丁APP扫码支付 </div>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')">下 载</el-button>
      <el-button @click="handleClick('cancel')">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import html2canvas from 'html2canvas';
  import vueQr from 'vue-qr';
  import logo from '../../../../../assets/head.png';

  export default {
    name: 'DialogCodeDownload',

    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },

    components: {
      vueQr,
    },

    data() {
      return {
        dialogVisible: true,
        logoSrc: logo,
      };
    },
    computed: {
      dialogTitle() {
        return this.updateRow.dialogTitle;
      },
    },

    mounted() {},

    methods: {
      handleClick(evName) {
        switch (evName) {
          case 'save':
            html2canvas(this.$refs.codeRef, {
              useCORS: true,
            }).then((canvas) => {
              const imgData = canvas.toDataURL('image/png');
              const img = new Image();
              img.src = imgData;
              img.onload = () => {
                const a = document.createElement('a');
                a.href = imgData;
                a.download = '二维码.png';
                a.click();
              };
            });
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

<style lang="scss" scoped>
  .dialog_body {
    width: 500px;
    height: 450px;
    background: #fff url('../../../../../assets/img/code_bg.png') no-repeat center center;
    text-align: center;
    .dialog_body_firstTitle {
      color: #ec6d36;
      font-size: 45px;
      line-height: 80px;
      font-weight: 700;
    }
    &_secondTitle {
      color: #ec6d36;
      font-weight: 700;
      font-size: 20px;
      line-height: 40px;
    }
    &_code {
      margin-top: 40px;
      // margin-bottom: 40px;
    }
    &_tip {
      color: #f6c5ab;
      line-height: 40px;
    }
  }
</style>
