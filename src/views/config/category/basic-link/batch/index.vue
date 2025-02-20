<template>
  <div class="charge-link-batch">
    <el-row type="flex">
      <el-col class="batch-left" style="padding: 15px; background: #fafafa">
        <el-tabs v-model="active" class="tabs-line">
          <el-tab-pane :label="isCancel ? '取消关联房屋' : '关联房屋'" name="house" :disabled="loadingLeft"></el-tab-pane>
          <el-tab-pane :label="isCancel ? '取消关联车位' : '关联车位'" name="carport" :disabled="loadingLeft"></el-tab-pane>
          <el-tab-pane :label="isCancel ? '取消关联公区' : '关联公区'" name="publicArea" :disabled="loadingLeft"></el-tab-pane>
        </el-tabs>
        <div v-if="pageType === 'carport'" class="flex-between pt-15 pb-15" :style="{ height: '64px' }">请选择车位</div>
        <div v-else-if="pageType === 'publicArea'" class="flex-between pt-15 pb-15" :style="{ height: '64px' }">请选择公区</div>
        <div class="flex-between pt-20 pb-15" v-else>
          <div>请选择客户群</div>
          <el-radio-group v-model="active2">
            <el-radio label="building">楼栋单元</el-radio>
            <el-radio label="room">房间号</el-radio>
          </el-radio-group>
        </div>
        <div v-if="pageType === 'room'">
          <search-form @search="handleSearch" :isCancel="isCancel"></search-form>
        </div>
        <elm-table
          border
          :columns="columns"
          :data="tableData"
          :highlight-current-row="false"
          :total="total"
          :listQuery.sync="params"
          :queryParams="GLOBAL.queryField"
          @pageChange="getTableList"
          :row-key="(row) => `${row.id}${row.chargeObjectId}${row.customerId}${row.parkId}`"
          :background="false"
          :pager-count="5"
          :max-height="roomHeight"
          @selection-change="handleSelectionChange"
          ref="multipleTable"
          v-loading="loadingLeft"
          @select-all="handleSelectionAll"
          :reserve-selection="true"
          @select="handleSelect"
        />
        <div class="flex-between batch-left-operate">
          <div
            >已选{{ pageTypeLabel }}数: <span>{{ checkedKeysLength }}</span></div
          >
          <el-button type="text" @click="handleClear">清空</el-button>
        </div>
      </el-col>
      <el-col :style="{ flex: 1, width: '100px' }" style="padding-left: 15px">
        <div class="flex-between pb-15">
          <div v-if="isCancel">请选择要取消关联的收费项：</div>
          <div class="batch-des" v-if="isCancel"
            ><span>*</span>注 ：以下列表会显示所选{{ pageType === 'publicArea' ? '公区' : '楼栋或房号' }}已关联的全部收费类别</div
          >
          <el-button type="primary" icon="el-icon-plus" @click="handleTable('create')" v-else>添加收费项</el-button>
        </div>
        <elm-table
          border
          :columns="linkObjectColumn"
          :data="linkObjectTableData"
          :highlight-current-row="false"
          :showPagination="false"
          max-height="550"
          class="mb-15"
          v-loading="loadingRight"
          @selection-change="handleSelectLinkObject"
          row-key="productId"
      /></el-col>
    </el-row>
    <CommonDialogFooter ref="dialogFooter">
      <el-button type="primary" @click="handleClick('save')">保存</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </CommonDialogFooter>
    <DialogProducts
      v-if="dialogShow"
      v-model="dialogShow"
      @getCheckedKeys="getCheckedKeys"
      :checkedKeys="query.productIds"
      :treeData="treeData"
    />
  </div>
</template>

<script lang="jsx">
  import { QUERY_DATA } from '@/store/Enums';
  import DialogProducts from '@/components/DialogProducts/index.vue';
  import SearchForm from './component/SearchForm.vue';
  import {
    BUILDING_COLUMNS,
    ROOT_COLUMNS,
    PUBLICAREA_COLUMNS,
    CARPORT_COLUMNS,
    LINK_OBJECT_COLUMN,
    SUB_METER_COLUMN,
    SUB_METER_NONE_COLUMN,
  } from './constant/columns';
  import { getTableList, productDetailList, feeCategoriesProducts, relation, isRelationProductList } from './service/interactors';

  export default {
    components: {
      SearchForm,
      DialogProducts,
    },
    data() {
      return {
        active: 'house',
        active2: 'building',
        // 左侧
        tableData: [],
        total: 0,
        params: QUERY_DATA,
        searchForm: {},
        checkedKeysLength: 0,
        loadingLeft: false,
        // 右侧
        linkObjectTableData: [],
        loadingRight: false,
        // 弹窗
        dialogShow: false,
        treeData: [],
        // 总提交参数
        query: {
          buildingIds: [],
          chargeObjects: [],
          productIds: [],
          productList: [],
        },
        isSelectAll: 0,
        linkObjectmultipleTable: [],
      };
    },
    computed: {
      linkObjectColumn() {
        const commonColumns = [...LINK_OBJECT_COLUMN];
        if (this.pageType === 'carport') {
          // 车位在收费项后面显示关联房间
          commonColumns.splice(commonColumns.findIndex((column) => column.prop === 'name') + 1, 0, {
            label: '关联房间',
            showOverflowTooltip: true,
            width: 120,
            render: (h, { row }) => {
              let lotRelInfoVOList = [];
              if (this.isCancel) {
                lotRelInfoVOList = row.lotRelInfoVOList;
              } else {
                this.query?.chargeObjects?.forEach(({ lotRelInfoVO }) => {
                  lotRelInfoVO && lotRelInfoVOList.push(lotRelInfoVO);
                });
              }
              return <span>{lotRelInfoVOList?.map((_) => _.houseFullName).join(',') || '-'}</span>;
            },
          });
        }
        if (this.isCancel) {
          return [
            {
              type: 'selection',
              width: 50,
              reserveSelection: true,
            },
            ...commonColumns,
            ...(this.pageType === 'room' ? SUB_METER_COLUMN : []),
            {
              label: '倍率',
              prop: 'magnification',
              width: 120,
              render: (h, { row }) => {
                return <span>{row.magnification || '-'}</span>;
              },
            },
            {
              label: '开始时间',
              prop: 'effectStartDate',
              width: 120,
              render: (h, { row }) => {
                return <span>{row.effectStartDate || '-'}</span>;
              },
            },
            {
              label: '终止时间',
              prop: 'effectEndDate',
              width: 120,
              render: (h, { row }) => {
                return <span>{row.effectEndDate || '-'}</span>;
              },
            },
          ];
        } else {
          return [
            ...commonColumns,
            ...SUB_METER_NONE_COLUMN,
            {
              label: '倍率',
              prop: 'magnification',
              width: 120,
              render: (h, { row }) => {
                return row.isEnergy ? (
                  <el-input-number
                    size="mini"
                    controls={false}
                    v-model={row.magnification}
                    style={{ width: '95px' }}
                  ></el-input-number>
                ) : (
                  <span>{row.magnification || '-'}</span>
                );
              },
            },
            {
              label: '开始时间',
              prop: 'effectStartDate',
              width: 165,
              render: (h, { row }) => {
                return (
                  <el-date-picker
                    v-model={row.effectStartDate}
                    type="date"
                    style={{ width: '100%' }}
                    valueFormat="yyyy-MM-dd"
                    placeholder="选择开始时间"
                    picker-options={{
                      disabledDate: (time) => {
                        return row.effectEndDate && time.getTime() > new Date(row.effectEndDate).getTime();
                      },
                    }}
                  />
                );
              },
            },
            {
              label: '终止时间',
              prop: 'effectEndDate',
              width: 165,
              render: (h, { row }) => (
                <el-date-picker
                  v-model={row.effectEndDate}
                  type="date"
                  style={{ width: '100%' }}
                  valueFormat="yyyy-MM-dd"
                  placeholder="选择终止时间"
                  picker-options={{
                    disabledDate: (time) => {
                      return row.effectStartDate && time.getTime() < new Date(row.effectStartDate).getTime();
                    },
                  }}
                />
              ),
            },
            {
              label: '操作',
              width: 50,
              prop: 'name',
              fixed: 'right',
              render: (h, { row }) => {
                return (
                  <div>
                    <el-button
                      type="text"
                      size="medium"
                      icon="el-icon-remove"
                      on-click={() => this.handleTable('delete', row)}
                      style={{ color: '#EA525A', fontSize: '16px' }}
                    ></el-button>
                  </div>
                );
              },
            },
          ];
        }
      },
      pageType() {
        if (this.active === 'house' && this.active2 === 'room') {
          return 'room';
        } else if (this.active === 'house' && this.active2 === 'building') {
          return 'building';
        } else if (this.active === 'publicArea') {
          return 'publicArea';
        } else {
          return 'carport';
        }
      },
      pageTypeLabel() {
        switch (this.pageType) {
          case 'building':
            return '楼栋';
          case 'room':
            return '房间';
          case 'publicArea':
            return '公区';
          default:
            return '车位';
        }
      },
      columns() {
        switch (this.pageType) {
          case 'building':
            return BUILDING_COLUMNS;
          case 'room':
            return ROOT_COLUMNS;
          case 'publicArea':
            return PUBLICAREA_COLUMNS;
          default:
            return CARPORT_COLUMNS;
        }
      },
      isCancel() {
        return this.$route.path === '/config/category/basic-link/cancel';
      },
      roomHeight() {
        if (this.pageType === 'room' && this.isCancel) return 350;
        if (this.pageType === 'room') return 420;
        return 550;
      },
    },
    watch: {
      pageType() {
        // 切换tabs重置一些参数
        this.query.buildingIds = [];
        this.query.chargeObjects = [];
        this.query.productIds = [];
        this.linkObjectTableData = [];
        this.handleClear();
        this.params = QUERY_DATA;
        if (this.pageType !== 'room') this.getTableList();
      },
    },
    async created() {
      if (this.pageType !== 'room') this.getTableList();
      this.treeData = await feeCategoriesProducts();
    },
    methods: {
      // 查询条件
      handleSearch(form) {
        this.searchForm = form;
        this.params = QUERY_DATA;
        this.handleClear();
        this.getTableList();
      },
      // 关联对象的数据楼栋/房屋/车位
      async getTableList() {
        this.loadingLeft = true;
        const { total, records } = await getTableList(
          this.pageType,
          {
            ...this.searchForm,
            ...this.params,
            isCancel: this.isCancel,
          },
          this.$store.state.useRoute.meta.typeName ?? this.$route.meta.typeName
        );
        this.total = total || 0;
        this.tableData = records;
        this.loadingLeft = false;
      },
      // 获取收费类别数据
      async getCheckedKeys(productIds) {
        this.loadingRight = true;
        this.query.productIds = productIds;
        this.linkObjectTableData = await productDetailList(productIds);
        this.linkObjectTableData = this.linkObjectTableData.map((i) => {
          if (i.isEnergy) {
            i.magnification = 1;
          }
          return i;
        });
        this.dialogShow = false;
        this.loadingRight = false;
      },
      // 选择关联对象数据
      async handleSelectionChange(rows) {
        this.checkedKeysLength = rows.length;
        if (this.pageType === 'building') {
          this.query.buildingIds = rows.map((i) => i.id);
        } else if (this.pageType === 'carport' && this.isCancel) {
          this.query.chargeObjects = rows.map((i) => {
            return {
              chargeObjectId: i.id,
              chargeObjectType: 'EXCLUSIVELOT',
              customerId: i.customerId,
              customerType: i.customerType,
            };
          });
        } else {
          this.query.chargeObjects = [...rows];
        }
        // 取消关联对象逻辑
        if (!this.isCancel) return false;
        this.loadingRight = true;
        this.linkObjectTableData = await isRelationProductList(this.query);
        this.linkObjectTableData = this.linkObjectTableData.map((i) => {
          if (i.isEnergy) {
            i.magnification = 1;
          }
          return i;
        });
        this.query.productIds = this.linkObjectTableData.map((i) => i.productId);
        this.loadingRight = false;
      },
      // 点击多选框
      handleSelect() {
        // 即无全选,也无取消
        this.isSelectAll = 2;
      },
      // 点击全选
      handleSelectionAll() {
        if (this.isSelectAll === 0) {
          // 全选
          this.isSelectAll = 1;
        } else {
          // 取消
          this.handleClear();
        }
      },
      // 清空
      handleClear() {
        this.isSelectAll = 0;
        this.$refs.multipleTable.clearSelection();
      },
      // 取消关联是选择多选框
      handleSelectLinkObject(rows) {
        this.linkObjectmultipleTable = rows;
      },
      /**
       * 收费类别表格操作
       * @create 新增
       * @edit 修改
       * @delete 删除
       */
      handleTable(action, row) {
        switch (action) {
          case 'create':
            this.dialogShow = true;
            break;
          case 'delete':
            this.query.productIds = this.query.productIds.filter((i) => i !== row.productId);
            this.getCheckedKeys(this.query.productIds);
            break;
          default:
            break;
        }
      },
      // 页面保存
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            if (this.isCancel) {
              this.query.productList = this.linkObjectmultipleTable;
              this.query.productIds = this.query.productList.map((i) => i.productId);
            } else {
              this.query.productList = this.linkObjectTableData;
            }

            if (!this.query.productList.length)
              return this.$message({
                message: this.isCancel ? '请选择要取消的收费项' : '请选择要关联的收费项',
                type: 'warning',
              });

            if (
              !this.isCancel &&
              this.query.productList.find((item) => item.isEnergy && (item.magnification === 0 || item.magnification === '0'))
            ) {
              return this.$message.error('倍率不能为0');
            }

            // if (!this.isCancel) {
            //   for (let j = 0; j < this.query.chargeObjects.length; j++) {
            //     for (let i = j + 1; i < this.query.chargeObjects.length; i++) {
            //       if (this.query.chargeObjects[j].chargeObjectId === this.query.chargeObjects[i].chargeObjectId) {
            //         return this.$message.warning(`${this.query.chargeObjects[i].roomNo}存在多个计费客户，请选择其中一个计费客户`);
            //       }
            //     }
            //   }
            // }

            await relation(this.isCancel, this.query, this.pageType);
            this.handleClick('cancel');
            break;
          case 'cancel':
            // this.$router.push({ path: '/config/category/basic-link' });
            this.$refs.dialogFooter.handleClose();
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  ::v-deep.charge-link-batch {
    background: #fff;
    // padding: 0 15px;
    color: $--color-text-primary;
    .delete-icon .el-button--text {
      color: #ea525a;
      font-size: 16px;
    }
    .batch-left {
      width: 400px;
      .elm-pagination {
        padding-top: 0px !important;
        padding: 8px !important;
        border: 1px solid #eee;
        border-top: 0px;
        overflow: hidden;
        .el-pagination__sizes {
          line-height: normal !important;
        }
        .el-pagination {
          padding: 0px;
        }
        .el-pagination__jump {
          display: none;
        }
        .el-pager li {
          min-width: 18px;
          line-height: 28px !important;
        }
        .el-pagination .el-select .el-input {
          width: 90px;
        }
      }
      &-operate {
        padding: 8px 0;
        color: $--color-text-primary;
        span {
          color: #2d73da;
        }
      }
    }
    .batch-des {
      font-size: 12px;
      color: #5d5f64;
      span {
        color: #f55023;
      }
    }
  }
</style>
