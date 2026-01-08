<template>
  <el-dialog
    title="收费类别管理"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="650px"
    top="30px"
  >
    <el-form label-width="85px">
      <el-form-item label="选择收费项">
        <div class="batch-tree" v-loading="loading">
          <el-input placeholder="请输入名称/编码" v-model="filterText" clearable>
            <i slot="prefix" class="el-input__icon el-icon-search"></i>
          </el-input>
          <div class="batch-tree-content">
            <el-tree
              :data="treeData"
              show-checkbox
              node-key="id"
              :props="defaultProps"
              :filter-node-method="filterNode"
              ref="tree"
              @check-change="checkChange"
            >
              <span class="custom-tree-node" slot-scope="{ data }">
                <div class="display-flex">
                  <div class="text-overflow" style="max-width: 70%" :style="{ marginRight: data.productId ? '5px' : '' }">{{
                    data.name
                  }}</div>
                  <template v-if="data.productId && data.code"
                    >(<div class="text-overflow" style="max-width: 30%">{{ data.code }}</div
                    >)</template
                  >
                </div>
              </span>
            </el-tree>
          </div>
        </div>
        <div style="font-size: 12px">已选择：{{ checkedKeys.length }}项</div>
      </el-form-item>
      <el-form-item label="修改类别">
        <el-select v-model="newId" placeholder="请选择收费类别">
          <el-option
            v-for="item in treeData"
            :key="item.id"
            :value="item.id"
            :label="item.name"
            :disabled="item.state === 0"
          ></el-option>
        </el-select>
      </el-form-item>
    </el-form>

    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')">确 定</el-button>
      <el-button @click="handleClick('cancel')">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import tableApi from '@/api/tables';
  import Api from '../service/api';

  export default {
    name: 'DialogManage',
    props: {
      isOdd: Boolean, // 是否零星
    },
    data() {
      return {
        dialogVisible: true,
        filterText: '',
        loading: false,
        treeData: [],
        checkedKeys: [],
        defaultProps: {
          children: 'feeProductDetailsVOS',
          label: 'name',
          disabled: (data) => {
            return data.disabled || (!data.productId ? false : !this.filterNode(this.filterText, data));
          },
        },
        newId: null,
      };
    },
    watch: {
      filterText(val) {
        this.$refs.tree.filter(val?.trim());
      },
    },
    async created() {
      this.treeData = await this.feeCategoriesProducts();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async feeCategoriesProducts() {
        const data = this.isOdd
          ? await this.getSelectData({
              apiName: 'getSporadicCategoryList',
              params: {
                projectId: useProject().projectId,
              },
              format: false,
            })
          : (
              await tableApi.pageList(
                {
                  orderBuzCode: '01,02',
                  projectId: useProject().projectId,
                  pageNo: 1,
                  pageSize: 500,
                },
                'config-basic-config'
              )
            )?.data?.records;
        function translators(arr) {
          return arr.map(function (item) {
            if (!item.productId) {
              item.disabled = !item.feeProductDetailsVOS?.length;
              translators(item.feeProductDetailsVOS || []);
            }
            return item;
          });
        }
        translators(data);
        return data;
      },
      filterNode(value, data) {
        if (!value) return true;
        if (!data.productId) return false;
        return data.name?.indexOf(value) !== -1 || data.code?.indexOf(value) !== -1;
      },
      checkChange() {
        const keys = this.$refs.tree.getCheckedKeys(true);
        this.checkedKeys = keys;
      },
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            if (!this.checkedKeys.length) return this.$message.warning('请选择收费项');
            if (!this.newId) return this.$message.warning('请选择收费类别');
            await Api.baseApi(
              {
                id: this.newId,
                name: this.treeData.find((item) => item.id === this.newId)?.name,
                productList: this.treeData
                  .map((item) => ({
                    categoryId: item.id,
                    categoryName: item.name,
                    ids: item.feeProductDetailsVOS?.filter((p) => this.checkedKeys.includes(p.id)).map((p) => p.id),
                  }))
                  .filter((item) => item.ids?.length > 0),
              },
              'moveProductCateBatch'
            );
            this.$message.success(`${this.checkedKeys.length}个收费项修改收费类别成功！`);
            this.$store.dispatch(`table/getTableData`);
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
    border: 1px solid #eee;
    border-radius: 4px;
    padding: 10px;

    &-title {
      font-size: 14px;
      color: $--color-text-primary;
      margin-bottom: 10px;
    }
    &-content {
      max-height: 400px;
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
