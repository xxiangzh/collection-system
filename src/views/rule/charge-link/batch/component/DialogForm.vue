<template>
  <el-dialog
    :title="dialogTitle"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="500px"
    top="30px"
  >
    <div class="batch-tree" v-loading="loading">
      <div class="batch-tree-title">请选择收费类别：</div>
      <el-input placeholder="请搜索类别" v-model="filterText">
        <i slot="prefix" class="el-input__icon el-icon-search"></i>
      </el-input>
      <div class="batch-tree-content">
        <el-tree :data="data" show-checkbox node-key="id" :props="defaultProps" :filter-node-method="filterNode" ref="tree">
        </el-tree>
      </div>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button @click="handleClick('cancel')">取 消</el-button>
      <el-button type="primary" @click="handleClick('save')">确 定</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';

  export default {
    name: 'DialogForm',
    props: {
      checkedKeys: {
        type: Array,
        default: () => [],
      },
      data: {
        type: Array,
        default: () => [],
      },
    },
    data() {
      return {
        dialogVisible: true,
        defaultProps: {
          children: 'products',
          label: 'name',
        },
        filterText: '',
        loading: false,
      };
    },
    computed: {
      dialogTitle() {
        return '添加收费类别';
      },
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
      ...mapActions('selects', ['getSelectData']),
      filterNode(value, data) {
        if (!value) return true;
        return data.name.indexOf(value) !== -1;
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            const keys = this.$refs.tree.getCheckedKeys();
            if (!keys.length) return this.$message.error('请选择收费类别');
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

<style lang="scss">
  .batch-tree {
    padding: 20px 40px 10px 40px;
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
</style>
