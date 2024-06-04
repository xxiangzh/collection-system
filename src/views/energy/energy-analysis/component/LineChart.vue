<template>
  <div style="width: 100%; height: 100%; position: relative">
    <div class="title-bar"></div>
    <div ref="container" style="width: 100%; height: 100%"></div>
  </div>
</template>

<script>
  import * as echarts from 'echarts';

  export default {
    props: {
      data: {
        type: Object,
        default: () => ({
          columns: ['月份', '供电局用量', '抄表汇总用量'],
          rows: [
            { 月份: '1月', 供电局用量: 884200, 抄表汇总用量: 885500 },
            { 月份: '2月', 供电局用量: 885800, 抄表汇总用量: 884700 },
            { 月份: '3月', 供电局用量: 883200, 抄表汇总用量: 884800 },
            { 月份: '4月', 供电局用量: 884200, 抄表汇总用量: 884100 },
            { 月份: '5月', 供电局用量: 884600, 抄表汇总用量: 884400 },
            { 月份: '6月', 供电局用量: 887200, 抄表汇总用量: 885100 },
            { 月份: '7月', 供电局用量: 885500, 抄表汇总用量: 884000 },
            { 月份: '8月', 供电局用量: 884900, 抄表汇总用量: 886800 },
            { 月份: '9月', 供电局用量: 886300, 抄表汇总用量: 885300 },
            { 月份: '10月', 供电局用量: 886500, 抄表汇总用量: 884900 },
            { 月份: '11月', 供电局用量: 887900, 抄表汇总用量: 883900 },
            { 月份: '12月', 供电局用量: 887500, 抄表汇总用量: 886100 },
          ],
        }),
      },
      title: {
        type: String,
        default: '',
      },
    },
    data() {
      return {
        chart: null,
      };
    },
    watch: {
      data() {
        this.initChart();
      },
    },
    mounted() {
      this.initChart();
      window.addEventListener('resize', this.resize);
    },
    beforeDestroy() {
      window.removeEventListener('resize', this.resize);
      this.destroy();
    },
    methods: {
      destroy() {
        this.chart?.dispose();
        this.chart = null;
      },
      initChart() {
        this.destroy();
        const {
          data: { columns, rows },
        } = this;
        this.chart = echarts.init(this.$refs.container);
        this.chart.setOption({
          title: {
            text: this.title,
            subtext: '用量',
            left: '1%',
          },
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'cross',
              label: {
                backgroundColor: '#6a7985',
              },
            },
          },
          legend: {
            data: columns.slice(1),
            right: '2%',
            itemStyle: {
              opacity: 1,
            },
          },
          grid: {
            left: '2%',
            right: '2%',
            bottom: '3%',
            containLabel: true,
          },
          xAxis: [
            {
              type: 'category',
              boundaryGap: false,
              data: rows.map((row) => row[columns[0]]),
            },
          ],
          yAxis: [
            {
              type: 'value',
              scale: true,
              // maxInterval: 1000,
              splitLine: {
                lineStyle: {
                  color: '#ddd',
                },
              },
            },
          ],
          series: columns.slice(1).map((column, index) => {
            let option = {
              name: column,
              type: 'line',
              itemStyle: {
                opacity: 0,
              },
              symbolSize: 8,
              emphasis: {
                focus: 'series',
                itemStyle: {
                  opacity: 1,
                },
              },
              data: rows.map((row) => row[column]),
            };
            // 只有一条时区域渐变
            if (columns.slice(1).length === 1) {
              option = {
                ...option,
                areaStyle: {
                  color: {
                    type: 'linear',
                    x: 0,
                    y: 0,
                    x2: 0,
                    y2: 1,
                    colorStops: [
                      {
                        offset: 0,
                        color: '#0789FF', // 0% 处的颜色
                      },
                      {
                        offset: 1,
                        color: '#FFFFFF', // 100% 处的颜色
                      },
                    ],
                    global: false,
                  },
                },
              };
            }
            // 第二条使用虚线
            if (index === 1) {
              option = {
                ...option,
                lineStyle: {
                  type: 'dashed',
                },
              };
            }
            return option;
          }),
          // 第一条颜色和第二条颜色
          color: ['#0789FF', '#FA4053'],
        });
      },
      resize() {
        this.chart?.resize();
      },
    },
  };
</script>

<style lang="scss" scoped>
  .title-bar {
    width: 2px;
    height: 16px;
    background: #008dca;
    position: absolute;
    top: 4px;
    left: 2px;
  }
</style>
