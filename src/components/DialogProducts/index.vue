<template>
  <el-dialog
    title="请选择收费项"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="550px"
    top="30px"
  >
    <div class="batch-tree" v-loading="loading">
      <el-input placeholder="请搜索收费项" v-model="filterText">
        <i slot="prefix" class="el-input__icon el-icon-search"></i>
      </el-input>
      <div class="batch-tree-content">
        <el-tree :data="treeData" show-checkbox node-key="id" :props="defaultProps" :filter-node-method="filterNode" ref="tree">
          <span class="custom-tree-node" slot-scope="{ data }">
            <div class="display-flex" style="justify-content: space-between">
              <div class="display-flex">
                <div class="text-overflow" style="max-width: 120px" :style="{ marginRight: data.productId ? '5px' : '' }">{{
                  data.name
                }}</div>
                <template v-if="data.productId && data.code"
                  >(<div class="text-overflow" style="max-width: 70px">{{ data.code }}</div
                  >)</template
                >
              </div>
              <div
                style="color: #999; margin-right: 5px; font-size: 12px; width: 30%; display: flex; justify-content: flex-end"
                v-if="data.productId"
              >
                <el-tooltip effect="light" placement="right">
                  <div slot="content">
                    {{
                      data.feeRuleId === 4 && data.isLadderPrice
                        ? data.priceString
                          ? data.priceString
                              .split('，')
                              .map((i) => `￥${Number(i)}`)
                              .join(',')
                          : ''
                        : data.price
                        ? `￥${data.price}`
                        : ''
                    }}
                  </div>
                  <div style="overflow: hidden; text-overflow: ellipsis">
                    {{
                      data.feeRuleId === 4 && data.isLadderPrice
                        ? data.priceString
                          ? data.priceString
                              .split('，')
                              .map((i) => `￥${Number(i)}`)
                              .join(',')
                          : ''
                        : data.price
                        ? `￥${data.price}`
                        : ''
                    }}
                  </div>
                </el-tooltip>
              </div>
            </div>
          </span>
        </el-tree>
      </div>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')">确 定</el-button>
      <el-button @click="handleClick('cancel')">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  export default {
    // 收费项树状列表弹窗
    name: 'DialogProducts',
    props: {
      checkedKeys: {
        type: Array,
        default: () => [],
      },
      treeData: {
        type: Array,
        default: () => [],
      },
      defaultProps: {
        type: Object,
        default: () => {
          return {
            children: 'products',
            label: 'name',
          };
        },
      },
    },
    data() {
      return {
        dialogVisible: true,
        filterText: '',
        loading: false,
      };
    },
    watch: {
      filterText(val) {
        this.$refs.tree.filter(val);
      },
    },
    mounted() {
      this.$nextTick(() => {
        this.$refs.tree.setCheckedKeys(this.checkedKeys);
      });
    },
    methods: {
      filterNode(value, data) {
        if (!value) return true;
        return data.name.indexOf(value) !== -1;
      },
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            const keys = this.$refs.tree.getCheckedKeys();
            if (!keys.length) return this.$message.error('请选择收费项');
            this.$emit('getCheckedKeys', keys);
            this.$emit('input', false);
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  .batch-tree {
    padding: 0px 40px 10px 40px;
    &-title {
      font-size: 14px;
      color: #1b355a;
      margin-bottom: 10px;
    }
    &-content {
      max-height: 480px;
      overflow-y: auto;
      margin-top: 15px;
    }
  }
  .el-tree-node__content {
    width: 100%;
  }
  .custom-tree-node {
    width: 87%;
  }
  .display-flex {
    display: flex;
    align-items: center;
  }
  .text-overflow {
    overflow: hidden;
    text-overflow: ellipsis;
  }
</style>
