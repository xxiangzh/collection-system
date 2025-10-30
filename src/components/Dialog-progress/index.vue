<template>
  <el-dialog
    :visible.sync="show"
    :show-close="false"
    :close-on-press-escape="false"
    lock-scroll
    width="300px"
    top="30%"
    custom-class="dialog-progress"
  >
    <el-progress :percentage="curPercentage" class="dialog-progress-progress" />
    <div style="text-align: center">正在处理，请稍候</div>
  </el-dialog>
</template>

<script>
  export default {
    name: 'Dialog-progress',
    props: {
      show: {
        type: Boolean,
        default: false,
      },
      isComplete: {
        type: Boolean,
        default: false,
      },
      speed: {
        type: Number,
        default: 1000,
      },
    },
    data() {
      return {
        curPercentage: 0,
        timer: null,
        successTimer: null,
      };
    },
    watch: {
      show(val) {
        if (val) {
          this.timer = setInterval(() => {
            if (this.curPercentage === 99) {
              clearInterval(this.timer);
              return;
            }
            this.curPercentage += 1;
          }, this.speed);
        } else {
          clearInterval(this.timer);
          clearInterval(this.successTimer);
          this.timer = null;
          this.successTimer = null;
          setTimeout(() => {
            this.curPercentage = 0;
          }, 400);
        }
      },
      isComplete(val) {
        if (val) {
          clearInterval(this.timer);
          this.successTimer = setInterval(() => {
            if (this.curPercentage === 100) {
              clearInterval(this.successTimer);
              setTimeout(() => {
                this.$emit('after');
              }, 1000);
              return;
            }
            this.curPercentage += 1;
          }, 2000 / (100 - this.curPercentage));
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  ::v-deep .dialog-progress {
    border-radius: 6px;
    .el-dialog__body {
      padding: 0;
      padding-bottom: 30px;
    }
    &-progress {
      margin: 0 12px 22px 30px;
    }
  }
</style>
