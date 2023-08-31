<template>
  <div>
    <el-tabs v-model="activeTab" type="card" class="tabs-card mb-15">
      <el-tab-pane label="楼栋房号" name="building"></el-tab-pane>
      <el-tab-pane label="公区" name="publicArea"></el-tab-pane>
    </el-tabs>
    <batch-tree ref="buildingRef" v-if="activeTab === 'building'" v-bind="$attrs" @checkChange="checkChange"></batch-tree>
    <batch-tree-public-area
      ref="publicAreaRef"
      v-if="activeTab === 'publicArea'"
      v-bind="$attrs"
      @checkChange="checkChange"
    ></batch-tree-public-area>
  </div>
</template>

<script>
  import BatchTree from './index.vue';
  import BatchTreePublicArea from './BatchTreePublicArea.vue';

  export default {
    components: { BatchTree, BatchTreePublicArea },
    data() {
      return {
        activeTab: 'building',
      };
    },
    watch: {
      activeTab() {
        this.$nextTick(() => {
          this.checkChange([]);
        });
      },
    },
    methods: {
      checkChange(data, checked) {
        this.$emit('checkChange', data, checked);
      },
      getCheckedNodes() {
        return this.activeTab === 'building'
          ? this.$refs.buildingRef.$refs.chargeObjTree.getCheckedNodes(true)
          : this.$refs.publicAreaRef.selectRows;
      },
    },
  };
</script>

<style></style>
