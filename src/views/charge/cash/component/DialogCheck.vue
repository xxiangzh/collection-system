<!--
 * @Author: your name
 * @Date: 2021-12-21 09:11:53
 * @LastEditTime: 2021-12-23 16:36:19
 * @LastEditors: your name
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \elm-secondaryg:\project\PC\collection-system\src\views\charge\cash\component\DialogCheck.vue
-->
<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogData.show"
    width="450px"
  >
    <div class="examine-dialog-content">
      <div class="examine-dialog-item">物业项目：{{ dialogData.data.length > 0 ? dialogData.data[0].projectName : '' }}</div>
      <div class="examine-dialog-item">收款时间：{{ startDate }} 至 {{ endDate }}</div>
      <div class="examine-dialog-item">审核条数：{{ dialogData.data.length }}</div>
      <div class="examine-dialog-item">合计金额：{{ sum }}</div>
    </div>
    <span slot="footer" class="flex-center">
      <el-button type="primary" @click="handleClick('save')">确 认</el-button>
      <el-button @click="$set(dialogData, 'show', false)">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { formatTime } from '@/utils/util';
  import { handleConfirm } from '../service/interactors';

  export default {
    name: 'DialogForm',
    props: {
      dialogData: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {
        startDate: '',
        endDate: '',
        sum: 0,
      };
    },
    computed: {},

    watch: {
      'dialogData.data': {
        handler() {
          console.log(this.dialogData.data, 'da');
          const dateArr = this.dialogData.data.map((item) => new Date(item.chargeTime).getTime()).sort((a, b) => a - b);
          this.startDate = formatTime(new Date(dateArr[0]), '{y}-{m}-{d}');
          this.endDate = formatTime(new Date(dateArr[dateArr.length - 1]), '{y}-{m}-{d}');
          this.sum =
            this.dialogData.data.length === 0 ? 0 : this.dialogData.data.map((item) => item.amount).reduce((a, b) => a + b);
        },
        immediate: true,
      },
    },

    methods: {
      ...mapActions('table', ['getTableData']),
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            const params = {
              confirmResult: 'APPROVED',
              serialNos: this.dialogData.data.map((item) => item.no),
            };
            await handleConfirm(params);
            this.$emit('input', false);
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
  .examine-dialog-content {
    padding: 0px 20px;
    .examine-dialog-item {
      font-size: 15px;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #666666;
      line-height: 32px;
    }
  }
</style>
