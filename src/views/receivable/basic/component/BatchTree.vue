<template>
  <div
    style="max-height: 336px; overflow: auto; min-height: 60px; border: 1px solid #ddd; padding: 15px 0"
    v-loading="treeLoading"
  >
    <el-tree
      v-show="!treeLoading && treeShow"
      ref="chargeObjTree"
      :props="props"
      :data="treeData"
      @check-change="(data, checked) => $emit('checkChange', data, checked)"
      node-key="id"
      show-checkbox
    />
    <el-empty description="暂无数据" :image-size="100" v-if="!treeLoading && !treeShow" />
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { fetch } from '../service/interactors';

  export default {
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        treeData: [],
        treeLoading: true,
        treeShow: true,
        props: {
          label: 'name',
          isLeaf: 'leaf',
        },
      };
    },
    async created() {
      const _listFuns = [];
      const _lists = { buildingsList: [], parksList: [] };
      Object.keys(_lists).forEach((item) => {
        _listFuns.push(
          (async () => {
            _lists[item] = await this.getSelectData({
              apiName: item,
              params: { projectId: this.updateRow.searchFormData.projectId },
              format: false,
            });
          })()
        );
      });
      await Promise.all(_listFuns);
      const { buildingsList, parksList } = _lists;
      const finalBuildList = await Promise.all([
        ...parksList.map(async (it) => {
          const parklotList = await this.getSelectData({
            apiName: 'parklotList',
            params: { projectId: this.updateRow.searchFormData.projectId, parkId: it.id },
            format: false,
          });

          return {
            ...it,
            children: parklotList.map((item) => {
              return {
                ...item,
                name: item.no,
                chargeObjectId: item.id,
                chargeObjectType: 'EXCLUSIVELOT',
                chargeObjectName: item.no,
                leaf: true,
              };
            }),
          };
        }),
        ...buildingsList.map(async (it) => {
          const cList = await fetch(
            {
              ...it,
              buildingId: it.id,
            },
            'chargeObjList'
          );
          return {
            ...it,
            children: cList.map((item) => {
              return {
                ...item,
                name: item.buildingUnitName ? `${item.buildingUnitName}-${item.roomNo}` : item.roomNo,
                chargeObjectName: item.buildingUnitName ? `${item.buildingUnitName}-${item.roomNo}` : item.roomNo,
                leaf: true,
              };
            }),
          };
        }),
      ]);
      this.treeData = [{ name: '全部', id: '全部', children: finalBuildList.filter((i) => i.children.length > 0) }];
      this.$nextTick(() => {
        this.treeLoading = false;
        this.treeShow = finalBuildList.length !== 0;
        this.$refs.chargeObjTree.store.nodesMap['全部'].expanded = true;
      });
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
    },
  };
</script>
