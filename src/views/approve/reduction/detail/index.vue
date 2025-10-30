<template>
  <div class="container">
    <div class="div-section" v-for="item in collapseList" :key="item.id">
      <el-collapse v-model="activeNames">
        <el-collapse-item :title="item.name" :name="item.id">
          <component :ref="item.ref" :is="item.componentName" :detailsInfo="detailsInfo" />
        </el-collapse-item>
      </el-collapse>
    </div>
    <div class="operate-btn">
      <el-button type="primary" @click="handleClick('submit')" v-if="showSubmitBtn">审批</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </div>
    <DialogCheck v-if="dialogCheckData.show" v-model="dialogCheckData.show" :dialogData="dialogCheckData" />
  </div>
</template>

<script>
  import eventBus from '@/layouts/components/AppTags/bus';
  import DetailInfo from './component/DetailInfo.vue';
  import ListFee from './component/ListFee.vue';
  import DialogCheck from '../component/DialogCheck.vue';
  import Api from '../service/api';

  export default {
    components: {
      DetailInfo,
      ListFee,
      DialogCheck,
    },
    data() {
      return {
        activeNames: [1, 2],
        collapseList: [
          {
            id: 1,
            name: '收费项清单',
            componentName: ListFee,
            ref: 'ListFee',
          },
          {
            id: 2,
            name: '审批详情',
            componentName: DetailInfo,
            ref: 'ReceiptsBills',
          },
        ],
        detailsInfo: {},
        showSubmitBtn: false,
        dialogCheckData: {
          show: false,
          data: {},
        },
      };
    },
    async created() {
      this.id = this.$route.params.id;
      this.getDetail();
    },
    methods: {
      async getDetail() {
        try {
          const [{ data: detailsInfo }] = await Promise.all([Api.baseApi({ id: this.id }, 'detail')]);
          const { isCanApproval, approvalStatus } = detailsInfo.details;

          this.detailsInfo = detailsInfo;
          this.showSubmitBtn = isCanApproval && (approvalStatus === 'WAIT' || approvalStatus === 'ING');
        } catch (error) {
          console.error('获取详情失败:', error);
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'submit':
            this.dialogCheckData = {
              show: true,
              data: {
                id: this.id,
              },
              success: () => {
                setTimeout(() => {
                  this.getDetail();
                }, 1000);
              },
            };
            break;
          case 'cancel':
            eventBus.$emit('close_current_tags', { autoRedirect: false });
            this.$router.push({
              name: 'approveReduction',
            });
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  $titlePadding: 14px;
  ::v-deep .el-collapse-item__header {
    font-size: 16px;
    font-weight: bold;
    color: $--color-text-primary;
    line-height: 50px;
    padding-left: $titlePadding;
    border-bottom: 1px solid #eee;
  }
  ::v-deep .el-collapse-item__arrow {
    margin-right: $titlePadding;
  }
  ::v-deep .el-collapse-item__wrap {
    padding: $titlePadding;
  }
  ::v-deep .el-collapse-item__content {
    padding-bottom: 0;
  }
  ::v-deep .div-section {
    margin-bottom: 14px;
    background: white;
  }
  .container {
    padding-bottom: 60px;
  }
  .operate-btn {
    position: absolute;
    bottom: 0;
    right: 0;
    left: 1px;
    z-index: 10;
    background-color: #ffffff;
    box-shadow: 0px -2px 3px 0px rgba(0, 0, 0, 0.05);
    height: 60px;
    line-height: 60px;
    text-align: center;
  }
</style>
