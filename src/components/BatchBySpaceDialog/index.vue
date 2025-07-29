<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    :width="dialogWidth"
    top="30px"
  >
    <template slot="title">
      <span class="el-dialog__title">{{ dialogData.title }}</span>
      <el-tooltip v-if="dialogData.tooltip" class="item" effect="light" placement="top">
        <div slot="content" style="max-width: 412px; color: #333; line-height: 20px; font-size: 13px">
          {{ dialogData.tooltip }}
        </div>
        <i class="el-icon-question ml-10" style="color: #999999; font-size: 18px"></i>
      </el-tooltip>
    </template>
    <div style="display: flex">
      <div style="margin-right: 20px; width: 310px" v-if="!household">
        <elm-form
          :ref-obj.sync="formData.ref"
          :data="formData.data"
          :field-list="formData.fieldList[formData.data.customerType]"
          :rules="{}"
          :list-type-info="listTypeInfo"
          label-position="left"
          label-width="110px"
          @handleEvent="handleEvent"
        >
          <template v-slot:form-customerType>
            <div class="customerTypeGroup">
              <el-radio-group size="small" v-model="customerType">
                <el-radio-button v-for="item in customerTypeList" :key="item.value" :label="item.value">
                  {{ item.label }}
                </el-radio-button>
              </el-radio-group>
            </div>
          </template>
          <template v-slot:form-roomNo>
            <div style="display: flex; width: 200px">
              <el-input v-model="formData.data.roomNo" placeholder="请输入房号" style="margin-right: 10px" />
              <el-button type="primary" @click="handleClick('search', formData.data.customerType)">查询</el-button>
            </div>
          </template>
        </elm-form>
        <elm-table
          border
          ref="leftTable"
          :columns="leftTable.columns[leftColumns[formData.data.customerType] || formData.data.customerType]"
          :data="leftTable.tableData"
          :highlight-current-row="false"
          :total="leftTable.total"
          :listQuery.sync="params"
          :queryParams="GLOBAL.queryField"
          @pageChange="getLeftTable"
          row-key="rowKey"
          :background="false"
          :pager-count="5"
          layout="sizes, prev, pager, next"
          :max-height="formData.data.customerType === 'space' ? 479 : 581"
          @selection-change="handleSelectionChange"
          v-loading="leftTable.loading"
          :reserve-selection="true"
        />
        <div class="flex-between batch-left-operate">
          <div>
            已选{{ listTypeInfo.customerTypeList[formData.data.customerType].label }}数:
            <span>{{ checkedKeysLength }}</span>
          </div>
          <el-button type="text" @click="handleClear">清空</el-button>
        </div>
      </div>
      <div style="flex: 1; overflow: hidden">
        <el-form ref="form" :model="form" label-width="70px" label-position="left">
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap">
            <template v-if="household">
              <el-form-item v-if="withPublicArea" label="请选择客户群" label-width="110px" required class="mr-20">
                <el-select
                  v-model="formData.data.customerType"
                  @change="householdCustomerTypeChange"
                  style="width: 180px"
                  filterable
                >
                  <el-option
                    v-for="item in [
                      { label: '房间', value: 'space' },
                      { label: '公区', value: 'publicArea' },
                    ]"
                    :label="item.label"
                    :value="item.value"
                    :key="item.value"
                  ></el-option>
                </el-select>
              </el-form-item>
              <el-form-item v-if="formData.data.customerType === 'publicArea'" label="公区" required class="mr-20">
                <el-select
                  :value="query.spaceIdList && query.spaceIdList[0]"
                  @input="
                    (val) => {
                      query.spaceIdList = val ? [val] : [];
                    }
                  "
                  style="width: 220px"
                  filterable
                >
                  <el-option
                    v-for="item in listTypeInfo.publicAreaList"
                    :label="item.roomNo"
                    :value="item.id"
                    :key="item.id"
                  ></el-option>
                </el-select>
              </el-form-item>
              <el-form-item
                v-if="formData.data.customerType === 'space'"
                label="楼栋单元"
                label-width="80px"
                required
                class="mr-20"
              >
                <el-select v-model="formData.data.buildingId" @change="buildingIdChange" style="width: 220px" filterable>
                  <el-option
                    v-for="item in listTypeInfo.buildingsList"
                    :label="item.label"
                    :value="item.value"
                    :key="item.value"
                  ></el-option>
                </el-select>
              </el-form-item>
              <el-form-item v-if="formData.data.customerType === 'space'" label="房间号" required class="mr-20">
                <el-select
                  :value="query.spaceIdList && query.spaceIdList[0]"
                  @input="
                    (val) => {
                      query.spaceIdList = val ? [val] : [];
                    }
                  "
                  style="width: 220px"
                  filterable
                >
                  <el-option
                    v-for="item in listTypeInfo.roomNoList"
                    :label="item.roomNo"
                    :value="item.id"
                    :key="item.id"
                  ></el-option>
                </el-select>
              </el-form-item>
            </template>
            <el-form-item label="收费项" label-width="55px">
              <el-cascader
                v-model="query.productIdList"
                style="width: 220px"
                :options="productSelectList"
                :props="productListProps"
                collapse-tags
                clearable
                filterable
                placeholder="请选择收费项"
              >
                <template slot-scope="{ node, data }">
                  {{ (node && node.level) > 1 ? `${data.code ? `(${data.code}) ` : ''}${data.name}` : data.name }}
                </template>
              </el-cascader>
            </el-form-item>
            <slot name="form" />
          </div>
        </el-form>
        <VxeTableTemplate
          :table-data="rightTableData"
          :tableColumns="rightTable.tableColumns"
          :is-loading="rightTable.loading"
          :pad="15"
          :maxHeight="580"
          :isShowPager="false"
          :showFooter="showFooter && sumUpFields.length > 0 && rightTableData.length > 0"
          :sumUpFields="sumUpFields"
          row-key="id"
        />
      </div>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick :loading="submitLoading">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { QUERY_DATA } from '@/store/Enums';
  import { useProject } from '@/hooks/event/useProject';
  import { COLUMNS, FIELD_LIST, CUSTOMER_TYPE_LIST, CUSTOMER_TYPE_LIST_WITH_PUBLICAREA } from './constant/fields';
  import Api from './service/api';
  import VxeTableTemplate from '@/components/VxeTableTemplate/index.vue';

  export default {
    name: 'BatchBySpaceDialog',
    props: {
      dialogData: {
        type: Object,
        default: () => {
          return {};
        },
      },
      rightTable: {
        type: Object,
        default: () => {
          return {
            tableData: [],
            loading: false,
            tableColumns: [],
          };
        },
      },
      dialogWidth: {
        type: String,
        default: '1300px',
      },
      orderBuzCode: {
        // 收费项类别，01常规，02多经
        type: String,
        default: '01,02',
      },
      showFooter: {
        type: Boolean,
        default: true,
      },
      sumUpFields: {
        type: Array,
      },
      getLeftApi: {
        type: Object,
        default: () => ({}),
      },
      leftColumns: {
        type: Object,
        default: () => ({}),
      },
      spaceMustParams: {
        // 房间时是否一定要选择条件后才可查询（违约金批量调整场景限制）
        type: Boolean,
        default: false,
      },
      // 是否按户
      household: {
        type: Boolean,
        default: false,
      },
      // 是否有公区
      withPublicArea: {
        type: Boolean,
        default: false,
      },
    },
    components: {
      VxeTableTemplate,
    },
    data() {
      return {
        form: {},
        checkedKeysLength: 0,
        isGetRightTable: false,
        query: {
          productIdList: [],
          buildingIdList: [],
          spaceIdList: [],
          parkLotIdList: [],
        },
        productListProps: {
          multiple: true,
          children: 'products',
          label: 'codeName',
          value: 'id',
          emitPath: false,
        },
        productSelectList: [],
        dialogVisible: false,
        params: QUERY_DATA,
        listTypeInfo: {
          buildingsList: [],
          customerTypeList: this.withPublicArea ? CUSTOMER_TYPE_LIST_WITH_PUBLICAREA : CUSTOMER_TYPE_LIST,
          roomNoList: [],
          publicAreaList: [],
        },
        formData: {
          ref: null,
          data: {
            customerType: Object.values(CUSTOMER_TYPE_LIST)[0].value,
          },
          fieldList: FIELD_LIST,
        },
        leftTable: {
          total: 0,
          loading: false,
          columns: {
            ...COLUMNS,
            buildingRadio: [
              {
                width: 50,
                render: (h, { row }) => {
                  return (
                    <span class="ml-5" on-click={() => this.handleSelectionChange([row])}>
                      <el-radio value={this.leftTable.selectionRows.some((item) => item.id === row.id)} label={true}>
                        <span v-show={false}></span>
                      </el-radio>
                    </span>
                  );
                },
              },
              {
                label: '楼栋单元',
                showOverflowTooltip: true,
                render: (h, { row }) => (
                  <span>
                    {row.name}
                    {row.unitName}
                  </span>
                ),
              },
            ],
          },
          tableData: [],
          selectionRows: [],
        },
        rightTableData: [],
        submitLoading: false,
      };
    },
    watch: {
      query: {
        handler(val) {
          if (this.household) {
            if (val?.spaceIdList?.length > 0) {
              this.$emit('getRightTable', val);
            }
            return;
          }
          const isGet = this.isGetRightTable && this.query[`${this.formData.data.customerType}IdList`].length !== 0;
          this.$emit('getRightTable', isGet ? val : false, this.leftTable.selectionRows, this.formData.data.customerType);
          this.isGetRightTable = true;
        },
        deep: true,
      },
      'rightTable.tableData': {
        handler(val) {
          if (this.rightTableData.length !== 0) {
            const existData = this.rightTableData.filter((item) => val.find((i) => i.id === item.id));
            const newData = val.filter((item) => !existData.find((i) => i.id === item.id));
            this.rightTableData = [...existData, ...newData];
          } else {
            this.rightTableData = val;
          }
        },
      },
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      handleSelectionChange(rows) {
        this.leftTable.selectionRows = rows;
        this.checkedKeysLength = rows.length;
        const curIdList = `${this.formData.data.customerType}IdList`;
        Object.keys(this.query).forEach((key) => {
          if (
            key !== 'productIdList' &&
            key !== curIdList &&
            Object.prototype.toString.call(this.query[key]) === '[object Array]'
          ) {
            this.query[key] = [];
          }
        });
        this.query[`${this.formData.data.customerType}IdList`] = rows.map((i) => i.id);
      },
      handleEvent(ev, val) {
        this.$emit('handleEvent', ev, val);
        switch (ev) {
          case 'customerType':
            this.leftDataInit();
            if (
              this.spaceMustParams &&
              this.formData.data.customerType === 'space' &&
              !this.formData.data.buildingId &&
              !this.formData.data.roomNo?.trim()
            ) {
              this.leftTable.tableData = [];
              this.leftTable.total = 0;
              return;
            }
            this.handleClick('search', val);
            break;
          default:
            break;
        }
      },
      // 数据初始化
      leftDataInit() {
        Object.keys(this.query).forEach((key) => {
          if (key !== 'productIdList' && Object.prototype.toString.call(this.query[key]) === '[object Array]') {
            this.query[key] = [];
          }
        });
        this.rightTableData = [];
        this.leftTable.tableData.length > 0 && this.handleClear();
        this.isGetRightTable = false;
        this.params = QUERY_DATA;
        this.formData.data = {
          ...this.formData.data,
          buildingId: '',
          roomNo: '',
        };
      },
      async getLeftTable() {
        try {
          if (
            this.spaceMustParams &&
            this.formData.data.customerType === 'space' &&
            !this.formData.data.buildingId &&
            !this.formData.data.roomNo?.trim()
          ) {
            return this.$message.warning('请选择楼栋单元或输入房间号');
          }
          this.leftTable.loading = true;
          // 如果是房间时的搜索入参
          const _form =
            this.formData.data.customerType !== 'space'
              ? {}
              : {
                  buildingId: this.formData.data.buildingId,
                  roomNo: this.formData.data.roomNo,
                  isExcludeParkLot: true,
                  isCancel: false,
                };
          const { data: tableData } = await Api.fetch(
            {
              ...this.params,
              ..._form,
              chargeObjectType:
                this.formData.data.customerType === 'parkLot'
                  ? 'EXCLUSIVELOT'
                  : this.formData.data.customerType === 'publicArea'
                  ? 'PUBLICAREA'
                  : '',
              projectId: useProject().projectId,
            },
            this.getLeftApi?.[this.formData.data.customerType] || this.formData.data.customerType
          );
          this.leftTable.tableData =
            tableData?.records.map((i) => ({
              rowKey: this.getLeftApi?.[this.formData.data.customerType]
                ? `${i.chargeObjectId}${i.chargeObjectType}${i.customerId}${i.customerType}`
                : i.id,
              ...i,
            })) || [];
          this.leftTable.total = tableData?.total || 0;
          this.leftTable.loading = false;
        } catch (error) {
          console.log(error);
          this.leftTable.loading = false;
          this.leftTable.tableData = [];
        }
      },
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            this.$set(this.params, 'pageNo', 1);
            this.getLeftTable();
            break;
          case 'save':
            try {
              this.$emit('onSubmit', this.rightTableData);
            } catch (error) {
              console.log(error);
            }
            break;
          case 'cancel':
            this.dialogVisible = false;
            setTimeout(() => {
              this.$emit('input', false);
            }, 500);
            break;
          default:
            break;
        }
      },
      // 清空
      handleClear() {
        this.$refs.leftTable.clearSelection();
        if (this.leftTable.selectionRows.length) {
          this.handleSelectionChange([]);
        }
      },
      async buildingIdChange() {
        this.query.spaceIdList = [];
        const { data } = await Api.fetch(
          {
            buildingId: this.formData.data.buildingId,
            isExcludeParkLot: true,
            isCancel: false,
            chargeObjectType: '',
            projectId: useProject().projectId,
          },
          'chargeObjList'
        );
        this.listTypeInfo.roomNoList =
          data.map((i) => ({
            rowKey: i.id,
            ...i,
          })) || [];
      },
      async householdCustomerTypeChange() {
        if (this.formData.data.customerType === 'publicArea') {
          this.query.spaceIdList = [];
          const { data } = await Api.fetch(
            {
              buildingId: '',
              isExcludeParkLot: true,
              isCancel: false,
              chargeObjectType: 'PUBLICAREA',
              projectId: useProject().projectId,
            },
            'chargeObjList'
          );
          this.listTypeInfo.publicAreaList =
            data.map((i) => ({
              rowKey: i.id,
              ...i,
            })) || [];
        }
      },
    },
    created() {
      if (this.household) {
        this.formData.data.customerType = 'space';
      }
      this.$nextTick(async () => {
        this.dialogVisible = true;
        this.leftDataInit();
        this.listTypeInfo.buildingsList = await this.getSelectData({
          apiName: 'buildingsList',
          params: { projectId: useProject().projectId },
          keepRest: true,
        });
        this.productSelectList = await this.getSelectData({
          apiName: 'feeCategoriesProducts',
          params: {
            projectId: useProject().projectId,
            orderBuzCode: this.orderBuzCode,
          },
          keepRest: true,
          format: false,
        });
        this.handleEvent('customerType', this.formData.data.customerType);
      });
    },
  };
</script>
<style lang="scss" scoped>
  .normal-dialog::v-deep .customerTypeGroup {
    width: 200px;
    display: flex;
    justify-content: flex-end;
    .el-radio-button__inner {
      width: 100px;
      font-size: 14px;
      background-color: #f3f6fb;
    }
    .el-radio-button__orig-radio:checked + .el-radio-button__inner {
      background-color: #fff;
      border-color: #dcdfe6;
      box-shadow: 0px 0 0 0 #dcdfe6;
      color: #606266;
      font-weight: 600;
    }
  }
  .normal-dialog::v-deep .elm-pagination {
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
    .el-pagination button {
      min-width: auto;
    }
    .el-pagination .btn-prev {
      padding-right: 6px;
    }
    .el-pagination .btn-next {
      padding-left: 6px;
    }
  }
</style>
