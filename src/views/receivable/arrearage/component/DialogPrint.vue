<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="700px"
  >
    <div class="link-dialog">
      <div class="block">
        <el-carousel trigger="click" height="150px">
          <el-carousel-item v-for="item in 4" :key="item">
            <h3 class="small">{{ item }}</h3>
          </el-carousel-item>
        </el-carousel>
      </div>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')">{{ isBatch ? '批量打印' : '打印' }}</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { Carousel, CarouselItem } from 'element-ui';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    components: {
      [Carousel.name]: Carousel,
      [CarouselItem.name]: CarouselItem,
    },
    data() {
      return {
        dialogVisible: true,
        loading: false,
      };
    },
    computed: {
      dialogTitle() {
        return '打印缴费通知单';
      },
      isBatch() {
        return this.updateRow.printType === 'printBatch';
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
      };
      console.log(this.form, '表单');
    },
    methods: {
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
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
<style>
  .el-carousel__item h3 {
    color: #475669;
    font-size: 14px;
    opacity: 0.75;
    line-height: 150px;
    margin: 0;
  }

  .el-carousel__item:nth-child(2n) {
    background-color: #99a9bf;
  }

  .el-carousel__item:nth-child(2n + 1) {
    background-color: #d3dce6;
  }
</style>
