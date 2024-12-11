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
            ref="tree"
            v-if="showTree"
            style="height: calc(100% - 54px)"
            :props="defaultProps"
            @node-click="handleNodeClick"
            highlight-current
            height="100%"
            lazy
            :load="loadNode"
            nodeKey="nodeKey"
          >
            <template slot-scope="{ data }">
              <div>
                <svg-icon v-if="data.icon" :name="data.icon" class="svg-icon mr-5"></svg-icon>{{ data[defaultProps.label] }}
              </div>
            </template>
          </el-virtual-tree>
        </div>
        <div style="flex: 1; padding-left: 15px">
          <el-empty v-if="!currentData" description="请选择仪表试图" :image-size="100" />
          <el-empty
            v-else-if="!chartData || !chartData.rows || !chartData.rows.length"
            description="暂无数据"
            :image-size="100"
          />
          <line-chart :data="chartData" :title="currentData[defaultProps.label]" v-else></line-chart>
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
          isLeaf: 'isLeaf',
        },
        leftTreeData: [],
        currentData: null,
        chartData: {},
        form: {
          projectId: '',
        },
        showTree: false,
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
        if (!this.form.projectId) return this.$message.warning('物业项目不能为空');
        this.initNavi();
      },
      async initNavi() {
        this.currentData = null;
        this.showTree = false;
        this.$nextTick(() => {
          this.showTree = true;
        });
      },
      async loadNode(node, resolve) {
        const params = {
          ...this.form,
        };
        console.log(node, params);
        if (node.level === 0) {
          resolve(
            this.tabActive === 1
              ? [
                  {
                    meterName: '水表',
                    energyType: 'WATER',
                    topLevel: true,
                    nodeKey: 1,
                  },
                  {
                    meterName: '电表',
                    energyType: 'ELECTRICITY',
                    topLevel: true,
                    nodeKey: 2,
                  },
                  {
                    meterName: '燃气表',
                    energyType: 'GAS',
                    topLevel: true,
                    nodeKey: 3,
                  },
                ]
              : await getCircuitNavi(params)
          );
        } else if (node.level === 1) {
          resolve(
            await getMeterNavi({
              ...params,
              energyType: node.data.energyType,
            })
          );
        } else {
          resolve(node.data.childMeters);
        }
      },
      async handleNodeClick(data, node) {
        if (data.topLevel) {
          node.isCurrent = false;
          this.currentData && this.$refs.tree.setCurrentNode(this.currentData);
          return;
        }
        if (this.currentData === data) return;
        this.currentData = data;
        const params = {
          ...data,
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
  div::v-deep {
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
