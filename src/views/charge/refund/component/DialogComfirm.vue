<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogData.show"
    :width="dialogData.width || '450px'"
  >
    <div v-loading="loading">
      <div class="examine-dialog-content" v-if="dialogData.type === 'examineBatch' || dialogData.type === 'reExamineBatch'">
        <div class="examine-dialog-item"
          >物业项目：{{ dialogData.data.length > 0 ? dialogData.data[0].projectName : projectName }}</div
        >
        <div class="examine-dialog-item"
          ><span style="white-space: nowrap">业务类型：</span><span>{{ businessTypeText }}</span></div
        >
        <div class="examine-dialog-item">退款时间：{{ startDate }} 至 {{ endDate }}</div>
        <div class="examine-dialog-item">{{ dialogData.formItemLabel || '审核条数' }}：{{ dialogData.data.length || count }}</div>
        <div class="examine-dialog-item">合计金额：{{ sum }} 元</div>
      </div>
      <div v-if="dialogData.type === 'examine'"> 确定审核通过吗？ </div>
      <div v-if="dialogData.type === 'reExamine'"> 确定反审吗？ </div>
    </div>
    <span slot="footer" class="flex-center">
      <el-button type="primary" :disabled="loading" @click="handleClick('save')" v-preventReClick>确 认</el-button>
      <el-button @click="$set(dialogData, 'show', false)">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { Loading } from 'element-ui';
  import { mapActions } from 'vuex';
  import { handleCheck, handleReCheck } from '@/api/common';
  import { formatTime } from '@/utils/util';
  import Api from '../service/api';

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
        loading: false,
        startDate: '',
        endDate: '',
        sum: 0,
        projectName: '',
        count: 0,
        businessTypeText: '',
      };
    },
    computed: {},

    watch: {
      'dialogData.data': {
        async handler() {
          if (this.dialogData.type !== 'examineBatch' && this.dialogData.type !== 'reExamineBatch') {
            return;
          }
          const { checkedAll, exceptArr, keywords } = this.dialogData.otherData;
          if (checkedAll) {
            try {
              this.loading = true;
              const { data: checkInfoData } = await Api.baseApi(
                {
                  excludeSerialNos: exceptArr.map((i) => i.no),
                  selectPageParam: keywords,
                  selectPageType: 2,
                },
                'getCheckInfo'
              );
              const { startTime, endTime, count, amount, projectName, businessTypeText } = checkInfoData;
              this.startDate = formatTime(new Date(startTime), '{y}-{m}-{d}') || '-';
              this.endDate = formatTime(new Date(endTime), '{y}-{m}-{d}') || '-';
              this.count = count;
              this.sum = amount;
              this.projectName = projectName;
              this.businessTypeText = businessTypeText;
              this.loading = false;
            } catch (error) {
              this.loading = false;
            }
          } else {
            const dateArr = this.dialogData.data.map((item) => new Date(item.createTime).getTime()).sort((a, b) => a - b);
            this.startDate = dateArr[0] ? formatTime(new Date(dateArr[0]), '{y}-{m}-{d}') : '-';
            this.endDate = dateArr[dateArr.length - 1] ? formatTime(new Date(dateArr[dateArr.length - 1]), '{y}-{m}-{d}') : '-';
            this.sum =
              this.dialogData.data.length === 0
                ? 0
                : this.dialogData.data
                    .map((item) => item.amount * 1)
                    .reduce((a, b) => a + b)
                    .toFixed(2);
            const _arr = [];
            this.dialogData.data.forEach((it) => {
              const _item = _arr.find((i) => i === it.businessTypeText);
              !_item && _arr.push(it.businessTypeText);
            });
            this.businessTypeText = _arr.length > 1 ? _arr.join(',') : _arr[0];
          }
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
            const loading = Loading.service({
              lock: true,
              text: '处理中，请稍等',
              background: 'rgba(0, 0, 0, 0)',
              fullscreen: true,
            });
            try {
              let params = {
                serialNos: this.dialogData.data.map((item) => item.no),
              };
              if (this.dialogData.type === 'examineBatch' || this.dialogData.type === 'reExamineBatch') {
                const { checkedAll, exceptArr, keywords } = this.dialogData.otherData;
                params = {
                  ...params,
                  selectAll: checkedAll,
                  excludeSerialNos: exceptArr.map((i) => i.no),
                  selectPageParam: keywords,
                  selectPageType: 1,
                };
              }
              if (this.dialogData.type === 'reExamine' || this.dialogData.type === 'reExamineBatch') {
                params.checkStatus = 'APPROVED';
                await handleReCheck(params);
              } else {
                params.checkStatus = 'NOAPPROVE';
                await handleCheck(params);
              }
              this.$message.success('操作成功');
              this.getTableData();
              if (this.dialogData.type === 'examineBatch' || this.dialogData.type === 'reExamineBatch') {
                this.$emit('success');
              }
              this.$emit('input', false);
              loading.close();
            } catch (error) {
              loading.close();
            }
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
      display: flex;
      font-size: 15px;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #666666;
      line-height: 32px;
    }
  }
</style>
