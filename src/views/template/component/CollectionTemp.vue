<template>
  <div v-if="JSON.stringify(data) !== '{}'" class="collection-record" id="checkPageCompleteJs">
    <h1>{{ data.projectName }}</h1>
    <br />
    <p>{{ data.chargeObjectName }} {{ data.customerName }}</p>
    <p>入住时间：</p>
    <p>至今欠费：基本费：{{ data.receivableTotalAmount }}， 违约金：{{ data.penalTotalAmount }}</p>
    <br />
    <div class="steps">
      <div class="step" v-for="(item, index) in data.records" :key="index">
        <div class="step__head">
          <div class="step__line" v-if="index !== data.records.length - 1">
            <i class="step__line-inner"></i>
          </div>
          <div class="step__icon is-text"></div>
        </div>
        <div class="step__main">
          <div class="step__title">
            <span class="time">{{ item.createTime }}</span>
            <span class="type">{{ item.type }}：{{ item.name }}</span>
            <span>{{ item.createBy }}</span>
          </div>
          <div class="step__description" v-if="item.content">
            {{ item.content }}
          </div>
          <!-- 运单号 -->
          <div v-if="item.waybillNo">运单号: {{ item.waybillNo }}</div>
          <!-- 运单状态 -->
          <div v-if="item.expressTrackVOS" class="mt-20">
            <el-timeline :reverse="true">
              <el-timeline-item v-for="(track, trackIndex) in item.expressTrackVOS" :key="trackIndex" hideTimestamp>
                <span>{{ track.opTime }}</span>
                <span class="mr-50 ml-50">{{ track.wayBillStatusText }}</span>
                <span>{{ track.opName }}</span>
                <div>{{ track.opDesc }}</div>
              </el-timeline-item>
            </el-timeline>
          </div>
          <div class="step__img" v-if="item.imgUrlList && item.imgUrlList.length > 0">
            <div v-for="(img, index2) in item.imgUrlList" :key="index2">
              <img class="img" :src="img" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import { Timeline, TimelineItem, Loading } from 'element-ui';
  import api from '../service/api';

  export default {
    name: 'collectionTemp',
    components: {
      [Timeline.name]: Timeline,
      [TimelineItem.name]: TimelineItem,
    },
    props: {
      params: {
        type: Object,
        default: () => {},
      },
      apiName: {
        type: String,
        default: '',
      },
    },
    data() {
      return {
        data: {},
      };
    },
    async created() {
      try {
        await this.getPrintData();
        this.$nextTick(() => {
          if (this.params?.autoPrint) {
            setTimeout(() => {
              window.print();
              window.close();
            }, 500);
          }
        });
      } catch {
        setTimeout(() => {
          window.close();
        }, 1000);
      }
    },
    methods: {
      // 获取打印数据
      async getPrintData() {
        const loadingInstance = Loading.service({
          fullscreen: true,
          text: '处理中，请稍等',
        });
        try {
          const { autoPrint, ...rst } = this.params;
          const { data } = await api.baseApi(rst, this.apiName);
          this.data = data ?? {};
        } catch (error) {
          console.log(error);
        } finally {
          loadingInstance.close();
        }
      },
    },
  };
</script>
<style lang="scss" scoped>
  .collection-record {
    width: 190mm;
    margin: 0 auto;
    h1 {
      font-size: 22px;
    }
    p {
      line-height: 1.5;
    }
    .step {
      display: flex;
      color: #333333;
      margin-bottom: 25px;
    }
    .step__head {
      width: 15px;
      position: relative;
      flex-grow: 0;
    }
    .step__line {
      position: absolute;
      background-color: #c0c4cc;
      width: 2px;
      top: 15px;
      bottom: -25px;
      left: 6px;
    }
    .step__icon.is-text {
      border-radius: 50%;
      border: 2px solid #999999;
    }
    .step__icon {
      width: 15px;
      height: 15px;
    }
    .step__line-inner {
      display: block;
      border: 1px solid #dedede;
      width: 0;
      height: 100%;
    }
    .step__main {
      padding-left: 10px;
      font-size: 14px;
      flex: 1;
    }
    .step__title {
      span {
        display: inline-block;
      }
      .time {
        width: 230px;
        font-size: 16px;
        font-weight: bold;
      }
      .type {
        width: 330px;
      }
    }
    .step__description {
      margin-top: 15px;
      padding-right: 0%;
      line-height: 1.5;
    }
    .step__img {
      width: 180mm;
      margin-top: 15px;
      .img {
        max-width: 100%;
        height: auto;
      }
    }

    ::v-deep .el-timeline-item {
      line-height: 18px;
      .el-timeline-item__node {
        background-color: #fff;
        border: 2px solid #999;
      }
    }
  }
</style>
