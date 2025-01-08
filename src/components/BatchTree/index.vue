<template>
  <div style="max-height: 336px; min-height: 60px; border: 1px solid #ddd; padding: 15px 0" v-loading="treeLoading">
    <el-virtual-tree
      v-show="!treeLoading && treeShow"
      ref="chargeObjTree"
      :props="props"
      :data="treeData"
      @check-change="(data, checked) => $emit('checkChange', data, checked)"
      node-key="treeId"
      show-checkbox
      height="300px"
    ></el-virtual-tree>
    <el-empty description="暂无数据" :image-size="100" v-if="!treeLoading && !treeShow" />
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import ElVirtualTree from '../ElVirtualTree';
  import Api from './service/api';

  export default {
    components: {
      ElVirtualTree,
    },
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
      leafApi: {
        type: String,
        default: '',
      },
      isPrintArrearage: {
        type: Boolean,
        default: false,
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
              params: { projectId: this.updateRow.projectId },
              format: false,
            });
          })()
        );
      });
      await Promise.all(_listFuns);
      const { buildingsList, parksList } = _lists;
      const finalBuildList = await Promise.all([
        ...parksList.map(async (it) => {
          const { data: parklotList } = await Api.baseApi(
            {
              projectId: this.updateRow.projectId,
              chargeObjectType: 'EXCLUSIVELOT',
              buildingId: it.id,
              isPrintArrearage: this.isPrintArrearage,
            },
            'chargeobjectlist'
          );

          return {
            ...it,
            treeId: it.id,
            children: parklotList.map((item) => {
              return {
                ...item,
                name: item.buildingUnitName
                  ? `${item.buildingUnitName}-${item.roomNo}${item.customerName ? `（${item.customerName}）` : ''}`
                  : item.roomNo,
                chargeObjectName: item.buildingUnitName ? `${item.buildingUnitName}-${item.roomNo}` : item.roomNo,
                treeId: `${item.chargeObjectId}${item.chargeObjectType}${item.customerId}${item.customerType}`,
                leaf: true,
              };
            }),
          };
        }),
        ...buildingsList.map(async (it) => {
          const { data: cList } = await Api.baseApi(
            {
              ...it,
              buildingId: it.id,
              isPrintArrearage: this.isPrintArrearage,
            },
            this.leafApi || 'chargeObjList'
          );
          return {
            ...it,
            treeId: it.id,
            children: cList.map((item) => {
              return {
                ...item,
                name: item.buildingUnitName
                  ? `${item.buildingUnitName}-${item.roomNo}${item.customerName ? `（${item.customerName}）` : ''}`
                  : item.roomNo,
                chargeObjectName: item.buildingUnitName ? `${item.buildingUnitName}-${item.roomNo}` : item.roomNo,
                treeId: `${item.chargeObjectId}${item.chargeObjectType}${item.customerId}${item.customerType}`,
                leaf: true,
              };
            }),
          };
        }),
      ]);
      this.treeData = [{ name: '全选', treeId: '全选', children: finalBuildList.filter((i) => i.children.length > 0) }];
      this.$nextTick(() => {
        this.treeLoading = false;
        this.treeShow = finalBuildList.length !== 0;
        this.$refs.chargeObjTree.store.nodesMap['全选'].expanded = true;
      });
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
    },
  };
</script>
