<template>
  <div style="background: #fff">
    <search-template ref="search" @init="searchInit" @updateFormData="updateFormData" />
    <div style="padding: 0 15px 15px; height: calc(100% - 64px)">
      <el-radio-group v-model="tabActive" size="large" @change="initNavi">
        <el-radio-button v-for="item in tabList" :key="item.value" :label="item.value">
          <svg-icon :name="`${item.icon}${tabActive === item.value ? '' : '-white'}`" class="svg-icon mr-5"></svg-icon
          >{{ item.label }}
        </el-radio-button>
      </el-radio-group>
      <div style="height: calc(100% - 42px); padding-top: 15px; display: flex">
        <div style="width: 240px; height: 100%; background: #f7f7f7">
          <div class="title">仪表视图</div>
          <el-virtual-tree
            style="height: calc(100% - 54px)"
            :data="leftTreeData"
            :props="defaultProps"
            @node-click="handleNodeClick"
            highlight-current
            height="100%"
          >
            <template slot-scope="{ data }">
              <div>
                <svg-icon v-if="data.icon" :name="data.icon" class="svg-icon mr-5"></svg-icon>{{ data[defaultProps.label] }}
              </div>
            </template>
          </el-virtual-tree>
        </div>
        <div style="flex: 1; padding-left: 15px">
          <el-empty v-if="!currentNode" description="请选择仪表试图" :image-size="100" />
          <el-empty
            v-else-if="!chartData || !chartData.rows || !chartData.rows.length"
            description="暂无数据"
            :image-size="100"
          />
          <line-chart :data="chartData" :title="currentNode[defaultProps.label]" v-else></line-chart>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import ElVirtualTree from '@/components/ElVirtualTree';
  import LineChart from './component/LineChart.vue';
  import { getMeterNavi, getCircuitNavi, getMeterData, getCircuitData } from './service/interactors';

  export default {
    components: {
      ElVirtualTree,
      LineChart,
    },
    data() {
      return {
        tabActive: 1,
        tabList: [
          { label: '仪表用量分析', value: 1, icon: 'dashboard' },
          { label: '回路用量分析', value: 2, icon: 'loop' },
        ],
        defaultProps: {
          children: 'childMeters',
          label: 'meterName',
        },
        leftTreeData: [],
        currentNode: null,
        chartData: {},
        form: {
          projectId: '',
        },
      };
    },
    computed: {},
    created() {},
    methods: {
      searchInit(projectId) {
        this.form.projectId = projectId;
        this.initNavi();
      },
      updateFormData(e, formData) {
        this.form = { ...formData };
        this.initNavi();
      },
      async initNavi() {
        const params = {
          ...this.form,
        };
        console.log('initNavi', params);
        this.leftTreeData = await (this.tabActive === 1 ? getMeterNavi(params) : getCircuitNavi(params));
        this.currentNode = null;
      },
      async handleNodeClick(node) {
        if (this.currentNode === node) return;
        this.currentNode = node;
        const params = {
          ...node,
          ...this.form,
        };
        console.log('handleNodeClick', params);
        this.chartData = await (this.tabActive === 1 ? getMeterData(params) : getCircuitData(params));
        console.log(this.chartData);
      },
    },
  };
</script>

<style scoped lang="scss">
  .title {
    font-size: 16px;
    font-weight: 600;
    color: #333333;
    line-height: 54px;
    padding-left: 15px;
  }
  ::v-deep {
    .el-tree {
      background: transparent;
      .el-tree-node__content {
        height: 36px;
      }
    }
    .el-tree--highlight-current .el-tree-node.is-current > .el-tree-node__content {
      background: #fff;
    }
  }
</style>
