<template>
  <div class="meter-type-list">
    <div class="title">
      业务类型
      <el-tooltip effect="light" placement="top">
        <div slot="content" style="max-width: 200px; color: #666; line-height: 17px; font-size: 12px">
          待复核：包括待复核、反冲待复核<br />已复核：包括待生成应收、已生成应收、已完成
        </div>
        <i class="el-icon-warning-outline ml-5" style="color: #999999; font-size: 14px"></i>
      </el-tooltip>
    </div>
    <div
      class="meter-type-item"
      v-for="item in meterTypeList"
      :key="item.value"
      :class="{ active: meterType === item.value }"
      @click="handleMeterType(item.value)"
    >
      <div class="statistics-label">
        <img :src="item.icon" alt="" />
        {{ item.label }}
      </div>
      <div class="statistics-list">
        <div v-for="stat in statisticsList" :key="stat.value" class="statistics-item">
          <div class="statistics-item-label">
            <img :src="stat.icon" alt="" />
            {{ stat.label }}
          </div>
          <div :style="item[stat.value] > 0 && stat.color ? `color: ${stat.color}` : ''">{{ item[stat.value] }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { SET_SEARCH_KEYS } from '@/store/mutation-types/common';
  import Api from '../service/api';
  import ic1 from '../../images/ic_1.png';
  import ic2 from '../../images/ic_2.png';
  import ic3 from '../../images/ic_3.png';
  import ic4 from '../../images/ic_4.png';
  import icCheck from '../../images/ic_check.png';
  import icEdit from '../../images/ic_edit.png';
  import icFinish from '../../images/ic_finish.png';

  export default {
    props: {
      data: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {
        meterTypeList: [
          { label: '收费（户表）', value: 1, icon: ic1 },
          { label: '收费（分摊）', value: 4, icon: ic2 },
          { label: '非收费（支付表）', value: 2, icon: ic3 },
          { label: '非收费（公区）', value: 3, icon: ic4 },
        ],
        meterType: this.data.meterType,
        statisticsList: [
          {
            label: '待复核',
            value: 'waitCheckCount',
            color: '#F55023',
            icon: icCheck,
          },
          {
            label: '已复核',
            value: 'hadCheckCount',
            icon: icFinish,
          },
          {
            label: '未抄表',
            value: 'notReadingCount',
            icon: icEdit,
          },
        ],
      };
    },
    computed: {
      keywords: {
        get() {
          return this.$store.state.common.keywords;
        },
        set(value) {
          this.$store.commit(`common/${SET_SEARCH_KEYS}`, value);
        },
      },
      stateStatisticsParamsString() {
        const { projectId, receivableMonth } = this.keywords;
        return projectId ? JSON.stringify({ projectId, receivableMonth }) : '';
      },
    },
    watch: {
      meterType() {
        this.$router.replace({
          query: {
            ...this.$route.query,
            meterType: this.meterType,
          },
        });
      },
      stateStatisticsParamsString() {
        this.getStateStatistics();
      },
    },
    activated() {
      this.$router.replace({
        query: {
          ...this.$route.query,
          meterType: this.meterType,
        },
      });
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      keywordsFun() {
        const { meterType } = this;
        // eslint-disable-next-line vue/no-mutating-props
        this.data.meterType = meterType;
        this.$set(this.keywords, 'meterType', meterType);
      },
      handleMeterType(value) {
        if (value === this.meterType) return;
        this.meterType = value;
        this.keywordsFun();
        this.$nextTick(() => {
          this.getTableData();
          this.$store.dispatch(`statistics/getStatisticData`);
        });
      },
      async getStateStatistics() {
        if (this.stateStatisticsParamsString) {
          const { data } = await Api.baseApi(JSON.parse(this.stateStatisticsParamsString), 'buzTypeStateStatistics');
          const meterTypeMap = this.meterTypeList.reduce((acc, item, index) => {
            acc[item.value] = {
              ...item,
              index,
            };
            return acc;
          }, {});
          data.sort((a, b) => meterTypeMap[a.buzType].index - meterTypeMap[b.buzType].index);
          this.meterTypeList = data.map((item) => ({
            ...item,
            label: item.buzTypeText,
            value: item.buzType,
            icon: meterTypeMap[item.buzType].icon,
          }));
        }
      },
    },
    created() {
      const meterType = Number(this.$route.query.meterType);
      if (this.meterTypeList.find((item) => item.value === meterType)) {
        this.meterType = meterType;
      }
      this.keywordsFun();
    },
  };
</script>

<style lang="scss" scoped>
  .meter-type-list {
    display: flex;
    flex-direction: column;
    row-gap: 15px;
    padding: 15px 10px;
    border-right: 1px solid #eeeeee;
    .title {
      font-weight: 600;
      color: #333333;
    }
    .meter-type-item {
      width: 170px;
      border-radius: 4px;
      border: 1px solid #eeeeee;
      padding: 10px;
      cursor: pointer;
      &.active {
        border-color: #2d73da;
        background: #fafcff;
        .statistics-label {
          color: #2d73da;
        }
      }
      .statistics-label {
        font-weight: 600;
        display: flex;
        align-items: center;
        img {
          width: 16px;
          height: 16px;
          margin-right: 5px;
        }
      }
      .statistics-list {
        display: flex;
        flex-direction: column;
        row-gap: 10px;
        margin-top: 15px;
      }
      .statistics-item {
        display: flex;
        justify-content: space-between;
        font-size: 12px;
        color: #999999;
        > div:nth-child(2) {
          color: #333333;
          font-weight: 600;
        }
        .statistics-item-label {
          display: flex;
          align-items: center;
          img {
            width: 10px;
            height: 10px;
            margin-right: 5px;
          }
        }
      }
    }
  }
</style>
