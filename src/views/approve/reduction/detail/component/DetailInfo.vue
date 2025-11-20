<template>
  <div>
    <div class="info-content">
      <div class="info-item" v-for="(item, index) in baseInfos" :key="index">
        <span class="info-label">{{ item.label }}: </span>
        <span class="info-value" :class="{ mark: item.prop === 'reduceTotalAmount' }">
          <ElmBadge v-if="item.prop === 'approvalStatus'" :status="badgeStatus" :text="details['approvalStatusText']" />
          <span v-else-if="item.prop === 'reduceBaseRatio' || item.prop === 'reducePenalRatio'">{{
            `${(details[item.prop] * 100).toFixed(2)}%`
          }}</span>
          <span v-else>{{ details[item.prop] }}</span>
        </span>
      </div>
    </div>
    <el-divider />
    <div class="info-content">
      <div class="info-other" v-for="(item, index) in otherInfos" :key="index">
        <span class="info-label">{{ item.label }}: </span>
        <span class="info-value">
          <span v-if="item.prop === 'applyAtt'" class="image-box">
            <template v-if="details[item.prop]">
              <el-image
                v-for="(item, index) in applyAttList"
                :key="index"
                :src="item"
                class="image"
                :preview-src-list="applyAttList"
              >
              </el-image>
            </template>
          </span>
          <span v-else>{{ details[item.prop] }}</span>
        </span>
      </div>
    </div>
    <el-divider />
    <div class="info-step">
      <p class="info-title">审批流程：</p>
      <el-steps direction="vertical">
        <el-step v-for="(item, index) in logList" :key="index">
          <template v-slot:icon>
            <div>
              <svg-icon name="step_s" size="14" v-if="item.operationStatus === 'PASS'"></svg-icon>
              <div class="circle-icon" v-else></div>
            </div>
          </template>
          <template v-slot:title>
            <div class="title">
              <span class="position">{{ item.operation }}</span
              ><span class="time">{{ item.createTime }}</span>
            </div>
          </template>
          <template v-slot:description>
            <div class="desc-status"
              ><span class="name">{{ item.operator }}</span
              ><span :class="`status status-${item.operationStatus}`">{{ item.operationResult }}</span>
            </div>
            <div class="desc-remark" v-if="item.operationIdeas"> {{ item.operationIdeas }} </div>
          </template>
        </el-step>
      </el-steps>
    </div>
  </div>
</template>

<script>
  export default {
    props: {
      detailsInfo: {
        type: Object,
        default: () => {},
      },
    },
    computed: {
      details() {
        return this.detailsInfo.details || {};
      },
      logList() {
        return this.detailsInfo.logList || [];
      },
      badgeStatus() {
        const status = this.detailsInfo.details?.approvalStatus;
        const statusMap = {
          PASS: 'success',
          REJECTED: 'error',
          CANCELED: '',
        };
        return statusMap[status] || 'warning';
      },
      applyAttList() {
        if (!this.details?.applyAtt) return [];
        return this.details.applyAtt.split(',');
      },
    },
    data() {
      return {
        baseInfos: [
          { label: '支付单号', prop: 'reduceSerialNo' },
          { label: '客户名称', prop: 'customerName' },
          { label: '计费对象', prop: 'chargeObjectName' },
          { label: '审批状态', prop: 'approvalStatus' },
          { label: '欠费合计金额', prop: 'feeTotalAmount' },
          { label: '待预收金额', prop: 'advanceAmount' },
          { label: '本金欠费金额', prop: 'feeBaseAmount' },
          { label: '违约金欠费金额', prop: 'feePenalAmount' },
          { label: '减免合计金额', prop: 'reduceTotalAmount' },
          { label: '本金减免金额', prop: 'reduceBaseAmount' },
          { label: '本金减免比例', prop: 'reduceBaseRatio' },
          { label: '违约金减免金额', prop: 'reducePenalAmount' },
          { label: '违约金减免比例', prop: 'reducePenalRatio' },
        ],
        otherInfos: [
          { label: '申请时间', prop: 'createTime' },
          { label: '申请人', prop: 'createBy' },
          { label: '申请说明', prop: 'applyRemark' },
          { label: '申请附件', prop: 'applyAtt' },
        ],
      };
    },
  };
</script>

<style scoped lang="scss">
  $fontSize: 14px;
  .info-content {
    display: flex;
    flex-wrap: wrap;
    row-gap: 12px;
    .info-item {
      flex: 1 1 25%;
      font-size: $fontSize;
    }
    .info-other {
      @extend .info-item;
      max-width: 25%;
      &:nth-child(3),
      &:last-child {
        flex: 1 1 100%;
        max-width: 100%;
      }
    }
    .info-label {
      color: #666666;
    }
    .info-value {
      color: $--color-text-primary;
      font-weight: 500;
      &.mark {
        color: #f55021;
      }
    }
    .image-box {
      vertical-align: top;
      .image {
        width: 56px;
        height: 56px;
        margin-right: 10px;
      }
    }
  }
  .info-step {
    .info-title {
      font-size: $fontSize;
      font-weight: bold;
      margin-bottom: 18px;
    }
    .circle-icon {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: 2px solid #999999;
    }
    .title {
      display: flex;
      justify-content: space-between;
      font-size: $fontSize;
      line-height: 24px;
      color: $--color-text-primary;
      .position {
        font-weight: bold;
      }
      .time {
        color: #666666;
      }
    }
    .desc-status {
      color: $--color-text-primary;
      margin-bottom: 8px;
      .name {
        font-size: $fontSize;
        margin-right: 10px;
      }
      .status {
        border-radius: 4px;
        padding: 4px;
        &-PASS {
          background: rgba(38, 189, 183, 0.1);
          color: #26bdb7;
        }
        &-REJECTED {
          background: rgba(245, 80, 33, 0.1);
          color: #f55021;
        }
        &-WAIT {
          background: rgba(51, 51, 51, 0.1);
          color: #666666;
        }
      }
    }
    .desc-remark {
      width: 100%;
      height: 26px;
      line-height: 26px;
      background: #f6f7f8;
      font-size: $fontSize;
      margin-bottom: 8px;
    }
  }
  ::v-deep .elm-badge {
    display: inline;
  }
  ::v-deep .el-step__description {
    padding-right: 0;
  }
  ::v-deep .el-step__icon.is-text {
    border: 0;
  }
  ::v-deep .el-step__line {
    background-color: #eeeeee;
  }
</style>
