<template>
  <div class="assign-house-panel">
    <div class="assign-house-panel__title">
      <span>未选择房屋</span>
      <span>100/200</span>
    </div>
    <div class="assign-house-panel__content">
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        :btnList="formData.btnList"
        inline
        label-width="0"
      />
      <el-tree
        :data="treeData"
        show-checkbox
        node-key="value"
        :default-expanded-keys="defaultExpandedKeys"
        ref="tree"
        :props="defaultProps"
        :filter-node-method="filterNode"
        style="height: 540px; overflow: auto"
        @check="check"
        @node-expand="nodeExpand"
        @node-collapse="nodeCollapse"
      >
      </el-tree>
    </div>
  </div>
</template>

<script>
  import { useDictionary } from '@/hooks/data/useDictsData.js';

  export default {
    props: {
      data: {
        type: Array,
        default: () => [],
      },
    },
    data() {
      return {
        /* ---- search 相关 ----*/
        listTypeInfo: {
          buildingsList: [],
          roomTypeList: [],
        },
        formData: {
          ref: null,
          data: {},
          rules: {},
          btnList: [],
          fieldList: [
            {
              label: '楼栋单元',
              value: 'buildingId',
              type: 'select',
              list: 'buildingsList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                filterable: true,
              },
            },
            {
              label: '房屋类型',
              value: 'chargeObjectType',
              type: 'select',
              list: 'roomTypeList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                filterable: true,
              },
            },
            {
              label: '房间号',
              value: 'roomNo',
              type: 'input',
              el: {
                clearable: true,
                style: 'width:490px',
                'prefix-icon': 'el-icon-search',
              },
            },
          ],
        },
        defaultProps: {
          children: 'children',
          label: 'label',
        },
        defaultExpandedKeys: [0],
      };
    },
    computed: {
      treeData() {
        const obj = {};
        this.data.forEach((item) => {
          if (!obj[item.buildingId]) obj[item.buildingId] = [];
          obj[item.buildingId].push(item);
        });
        const children = Object.values(obj).map((arr) => ({
          label: arr[0].buildingName,
          value: arr[0].buildingId,
          children: arr.map((item) => ({
            ...item,
            label: item.roomNo,
            value: `${item.buildingId}-${item.chargeObjectId}`,
            isLeaf: true,
          })),
        }));
        return children?.length
          ? [
              {
                label: '全部',
                value: 0,
                children,
              },
            ]
          : [];
      },
    },
    watch: {
      treeData: {
        handler() {
          this.listTypeInfo.buildingsList = this.treeData[0]?.children ?? [];
          this.$nextTick(() => {
            this.triggerFilter();
          });
        },
        immediate: true,
      },
      'formData.data': {
        handler() {
          this.triggerFilter();
        },
        deep: true,
      },
    },
    async created() {
      // TODO: 房屋类别只要规划房屋/经营房屋数据
      useDictionary('SPTPE').then((data) => {
        this.listTypeInfo.roomTypeList = {
          PLANHOUSE: data.PLANHOUSE,
          MANAGEHOUSE: data.MANAGEHOUSE,
        };
      });
    },
    methods: {
      filterNode(_, data) {
        const { buildingId, chargeObjectType, roomNo } = this.formData.data;
        return (
          data.isLeaf &&
          (!buildingId || data.buildingId === buildingId) &&
          (!chargeObjectType || data.chargeObjectType === chargeObjectType) &&
          (!roomNo?.trim() || data.roomNo?.includes(roomNo?.trim()))
        );
      },
      triggerFilter() {
        console.log('triggerFilter');
        this.$refs.tree?.filter();
        this.$nextTick(() => {
          this.$refs.tree?.setCheckedNodes([]);
          this.$emit('checkChange', []);
        });
      },
      check() {
        this.$emit(
          'checkChange',
          this.$refs.tree.getCheckedNodes(true, false).filter((item) => item.isLeaf)
        );
      },
      nodeExpand({ value }) {
        this.defaultExpandedKeys.push(value);
      },
      nodeCollapse({ value }) {
        this.defaultExpandedKeys = this.defaultExpandedKeys.filter((v) => v !== value);
      },
    },
  };
</script>

<style lang="scss" scoped>
  .assign-house-panel {
    width: 522px;
    border: 1px solid #dddddd;
    .assign-house-panel__title {
      height: 45px;
      padding: 0 15px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: #f4f4f4;
      border-bottom: 1px solid #dddddd;
      span:nth-child(1) {
        font-weight: 600;
        font-size: 16px;
        color: #333333;
      }
      span:nth-child(2) {
        font-weight: 400;
        font-size: 12px;
        color: #666666;
      }
    }
    .assign-house-panel__content {
      padding: 15px 5px 5px 15px;
    }
  }
  ::v-deep {
    .el-form-item__label {
      display: none !important;
    }
  }
</style>
