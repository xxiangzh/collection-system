<template>
  <div class="charge-link-batch">
    <el-row type="flex">
      <el-col class="batch-left" style="padding: 15px; background: #fafafa">
        <el-tabs v-model="active" class="tabs-line">
          <el-tab-pane label="房屋收费项" name="house" :disabled="loadingLeft"></el-tab-pane>
          <el-tab-pane label="车位收费项" name="carport" :disabled="loadingLeft"></el-tab-pane>
          <el-tab-pane label="公区收费项" name="publicArea" :disabled="loadingLeft"></el-tab-pane>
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
        <div v-if="pageType === 'building' || pageType === 'room'">
          <search-form @search="handleSearch" :pageType="pageType"></search-form>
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
          :reserve-selection="true"
          :select-on-indeterminate="false"
        />
        <div class="flex-between batch-left-operate">
          <div
            >已选{{ pageTypeLabel }}数: <span>{{ checkedKeysLength }}</span></div
          >
          <el-button type="text" @click="handleClear">清空</el-button>
        </div>
      </el-col>
      <el-col :style="{ flex: 1, width: '100px' }" style="padding-left: 15px">
        <el-tabs type="card" v-model="active3" class="tabs-card mb-15">
          <el-tab-pane label="批量修改" name="edit"></el-tab-pane>
          <el-tab-pane label="批量取消关联" name="cancel"></el-tab-pane>
        </el-tabs>
        <search-form-right @search="handleSearchRight" :pageType="pageType"></search-form-right>
        <div class="mb-15"
          ><VxeTableTemplate
            ref="linkObjectTable"
            :table-data="linkObjectTableData"
            :tableColumns="linkObjectColumn"
            :is-loading="loadingRight"
            :pad="15"
            :maxHeight="550"
            :isShowPager="false"
            :row-config="{ useKey: true, keyField: 'id' }"
            :checkbox-config="{ checkField: '_isCheck', checkMethod: ({ row }) => !isRowUneditable(row) }"
            :tooltip-config="{ showAll: true, contentMethod: ({ row }) => rowUneditableContent(row) }"
            @selectionChange="handleSelectLinkObject"
        /></div>
      </el-col>
    </el-row>
    <CommonDialogFooter ref="dialogFooter">
      <el-button type="primary" @click="handleClick('save')" :disabled="linkObjectmultipleTable.length === 0">确认</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </CommonDialogFooter>
    <dialog-form v-if="dialogShow" v-model="dialogShow" @action="handleBatchManage"></dialog-form>
    <dialog-gen-rec v-if="dialogGenRecShow" v-model="dialogGenRecShow" :update-row="uData"></dialog-gen-rec>
  </div>
</template>

<script lang="jsx">
  import { QUERY_DATA } from '@/store/Enums';
  import ElmBadge from '@/components/Elm-badge/index.vue';
  import SearchForm from './component/SearchForm.vue';
  import SearchFormRight from './component/SearchFormRight.vue';
  import DialogForm from './component/DialogForm.vue';
  import { BUILDING_COLUMNS, ROOT_COLUMNS, PUBLICAREA_COLUMNS, CARPORT_COLUMNS, LINK_OBJECT_COLUMN } from './constant/columns';
  import { getTableList, batchManage, isRelationProductList, batchCancel } from './service/interactors';
  import DialogGenRec from './component/DialogGenRec.vue';
  import { useProject } from '@/hooks/event/useProject';
  import { formatTime } from '@/utils/util.js';

  export default {
    components: {
      SearchForm,
      DialogForm,
      SearchFormRight,
      DialogGenRec,
    },
    data() {
      return {
        active: 'house',
        active2: 'building',
        active3: 'edit',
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
        // 查询右侧表格的提交参数
        query: {
          buildingIdList: [],
          chargeObjectList: [],
          productIdList: [],
        },
        linkObjectmultipleTable: [],
        // 弹窗
        dialogShow: false,
        dialogGenRecShow: false,
        uData: null,
      };
    },
    computed: {
      linkObjectColumn() {
        let prefixColumn = [];
        switch (this.pageType) {
          case 'carport':
            prefixColumn = [
              {
                label: '车场',
                prop: 'buildingName',
                width: 100,
                showOverflowTooltip: true,
              },
              {
                label: '车位号',
                prop: 'roomNo',
                showOverflowTooltip: true,
              },
              {
                label: '客户名称',
                prop: 'customerName',
                width: 100,
                showOverflowTooltip: true,
              },
              {
                label: '关联房间',
                showOverflowTooltip: true,
                width: 120,
                render: (h, { row }) => {
                  return <span>{row.lotRelInfoVO?.houseFullName || '-'}</span>;
                },
              },
            ];
            break;
          case 'publicArea':
            prefixColumn = [
              {
                label: '公区名称',
                prop: 'roomNo',
                width: 120,
                showOverflowTooltip: true,
              },
              {
                label: '客户名称',
                prop: 'customerName',
                width: 100,
                showOverflowTooltip: true,
              },
            ];
            break;
          default:
            prefixColumn = [
              {
                label: '楼栋单元',
                prop: 'buildingName',
                width: 100,
                showOverflowTooltip: true,
              },
              {
                label: '房间号',
                prop: 'roomNo',
                showOverflowTooltip: true,
              },
              {
                label: '客户名称',
                prop: 'customerName',
                width: 100,
                showOverflowTooltip: true,
              },
            ];
            break;
        }
        const columns = [
          {
            type: 'checkbox',
            width: 50,
          },
          ...prefixColumn,
          ...LINK_OBJECT_COLUMN,
          {
            label: '倍率',
            prop: 'magnification',
            width: 90,
            render: (h, { row }) => {
              return <span>{row.magnification || '-'}</span>;
            },
          },
          {
            label: '状态',
            prop: 'isEnableText',
            width: 100,
            render: (h, { row }) => {
              return <ElmBadge status={row.isEnable ? 'success' : ''} text={row.isEnableText} />;
            },
          },
          {
            label: '开始时间',
            prop: 'effectStartDate',
            width: 170,
            render: (h, { row }) => {
              return row._isEdit ? (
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
              ) : (
                <span>{row.effectStartDate || '-'}</span>
              );
            },
          },
          {
            label: '终止时间',
            prop: 'effectEndDate',
            width: 170,
            render: (h, { row }) => {
              return row._isEdit ? (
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
              ) : (
                <span>{row.effectEndDate || '-'}</span>
              );
            },
          },
        ];
        if (this.active3 !== 'cancel') {
          columns.push({
            label: '操作',
            width: 50,
            prop: 'name',
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  {row._isEdit ? (
                    <el-button type="text" size="medium" on-click={() => this.handleTable('save', row)}>
                      保存
                    </el-button>
                  ) : (
                    <el-button
                      type="text"
                      size="medium"
                      on-click={() => this.handleTable('edit', row)}
                      disabled={this.isRowUneditable(row)}
                    >
                      修改
                    </el-button>
                  )}
                </div>
              );
            },
          });
        }
        return columns.map((column) => ({
          ...column,
          field: column.prop,
          title: column.label,
          width: column.width ?? 80,
        }));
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
      roomHeight() {
        if (this.pageType === 'room') return 350;
        if (this.pageType === 'building') return 500;
        return 550;
      },
    },
    watch: {
      pageType() {
        // 切换tabs重置一些参数
        this.query.buildingIdList = [];
        this.query.chargeObjectList = [];
        this.query.productIdList = [];
        this.linkObjectTableData = [];
        this.handleClear();
        this.params = QUERY_DATA;
        if (this.pageType === 'carport' || this.pageType === 'publicArea') this.getTableList();
      },
      active3() {
        this.$refs.linkObjectTable?.$refs.xTable?.clearCheckboxRow();
        this.$refs.linkObjectTable?.clearSelected();
      },
    },
    created() {},
    methods: {
      isRowUneditable(row) {
        return this.isRowUneditable1(row) || this.isRowUneditable2(row);
      },
      isRowUneditable1(row) {
        return /* this.active3 !== 'cancel' &&  */ row?.canEdit === false;
      },
      isRowUneditable2(row) {
        return row.state === 0;
      },
      rowUneditableContent(row) {
        if (this.isRowUneditable(row)) {
          const name = `${row.buildingName}${row.roomNo} ${row.customerName} `;
          return this.isRowUneditable2(row)
            ? `${row.productName}${row.productCode ? `(${row.productCode})` : ''}收费项已封存，不可选中`
            : row.relationType === 'CTR'
            ? `${name}收费项是多经应收，不可选中`
            : `${name}收费项已生成应收，不可选中`;
        }
        return '';
      },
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
        const { total, records } = await getTableList(this.pageType, {
          ...this.searchForm,
          ...this.params,
          isCancel: true,
        });
        this.total = total || 0;
        this.tableData = records;
        this.loadingLeft = false;
      },
      // 选择关联对象数据
      handleSelectionChange(rows) {
        this.checkedKeysLength = rows.length;
        if (this.pageType === 'building') {
          this.query.buildingIdList = rows.map((i) => i.id);
        } else if (this.pageType === 'room') {
          this.query.chargeObjectList = [...rows];
        } else {
          this.query.chargeObjectList = [...rows];
        }
        this.getLinkObjTable();
      },
      handleSearchRight(form) {
        this.query = {
          ...this.query,
          ...form,
        };
        this.getLinkObjTable();
      },
      async getLinkObjTable() {
        this.loadingRight = true;
        const data = await isRelationProductList(this.query);
        this.linkObjectTableData = data.map((i) => {
          if (i.isEnergy) {
            i.magnification = 1;
          }
          i._isCheck = false;
          return i;
        });
        this.$refs.linkObjectTable?.clearSelected();
        this.loadingRight = false;
      },
      // 清空
      handleClear() {
        this.isSelectAll = 0;
        this.$refs.multipleTable.clearSelection();
      },
      // 收费项管理选择多选框
      handleSelectLinkObject(rows) {
        this.linkObjectmultipleTable = rows;
      },
      /**
       * 收费项管理列表操作
       * @edit 编辑
       * @save 保存
       */
      async handleTable(action, row) {
        switch (action) {
          case 'edit':
            this.$set(row, '_isEdit', true);
            break;
          case 'save':
            const { effectStartDate, effectEndDate } = row;
            await this.switchSettlement([row], effectEndDate, async (dtoList) => {
              await batchManage({
                effectStartDate,
                effectEndDate,
                productRelationIdList: [row.id],
                dtoList,
              });
              const list = await isRelationProductList(this.query);
              const data = list?.find((item) => item.id === row.id);
              data &&
                Object.keys(data).forEach((key) => {
                  if (Object.prototype.hasOwnProperty.call(data, key)) {
                    row[key] = data[key];
                  }
                });
              this.$set(row, '_isEdit', false);
            });
            break;
          default:
            break;
        }
      },
      // 页面保存
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            if (this.active3 === 'cancel') {
              await batchCancel({
                productMapperDTOS: this.linkObjectmultipleTable,
              });
              this.handleClick('cancel');
              return;
            }
            if (!this.linkObjectmultipleTable.length) {
              return this.$message({
                message: '请选择要管理的收费项',
                type: 'warning',
              });
            }

            this.$confirm('是否对所选择的收费项关联进行批量管理?', '提示', {
              confirmButtonText: '是',
              cancelButtonText: '否',
              customClass: 'danger-msg',
              center: true,
            })
              .then(() => {
                this.dialogShow = true;
              })
              .catch(() => {});
            break;
          case 'cancel':
            // this.$router.push({ path: '/config/category/basic-link' });
            this.$refs.dialogFooter.handleClose();
            break;
          default:
            break;
        }
      },
      async handleBatchManage(params) {
        await this.switchSettlement([...this.linkObjectmultipleTable], params.effectEndDate, async (dtoList) => {
          await batchManage(
            {
              ...params,
              productRelationIdList: this.linkObjectmultipleTable.map((item) => item.id),
              dtoList,
            },
            true
          );
          this.dialogShow = false;
          this.$nextTick(() => {
            this.handleClick('cancel');
          });
        });
      },
      async switchSettlement(productList, effectEndDate, callback) {
        const productRelationIdList = [];
        productList.forEach((i) => {
          // 收费规则ID不为 5 并且是能耗类并且原来是生效的并且修改后的结束时间是过期时间才需要切换结算
          if (
            i.feeRuleId !== '5' &&
            i.isEnergy &&
            i.isEnable &&
            effectEndDate &&
            new Date(effectEndDate).getTime() <= new Date(formatTime(new Date(), '{y}-{m}-{d}')).getTime()
          ) {
            productRelationIdList.push(i.id);
          }
        });
        if (!productRelationIdList.length) {
          await callback?.();
          return;
        }
        const action = await this.$confirm('是否进行切换结算?', '提示', {
          distinguishCancelAndClose: true,
          confirmButtonText: '是',
          cancelButtonText: '否',
          customClass: 'danger-msg',
          center: true,
        }).catch((a) => a);
        if (action === 'confirm') {
          this.uData = {
            ...useProject(),
            productRelationIdList,
            effectEndDate,
            callback,
          };
          this.dialogGenRecShow = true;
          return true;
        } else if (action === 'cancel') {
          await callback?.();
          return false;
        }
        return Promise.reject(new Error());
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
