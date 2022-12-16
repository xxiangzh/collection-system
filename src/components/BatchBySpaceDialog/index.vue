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
    <div style="display: flex">
      <div style="margin-right: 20px; width: 310px">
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
          :columns="leftTable.columns[formData.data.customerType]"
          :data="leftTable.tableData"
          :highlight-current-row="false"
          :total="leftTable.total"
          :listQuery.sync="params"
          :queryParams="GLOBAL.queryField"
          @pageChange="getLeftTable"
          row-key="id"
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
      <div style="flex: 1">
        <div style="display: flex; align-items: center">
          <span style="margin-right: 10px">收费项</span>
          <el-cascader
            @change="productSelectChange"
            style="width: 240px"
            :options="productSelectList"
            :props="productListProps"
            collapse-tags
            clearable
          />
          <template v-if="dialogData.data.feeTypeLabel">
            <span style="margin: 0 10px">费用类型</span>
            <el-input :value="dialogData.data.feeTypeLabel" disabled style="width: 222px" />
          </template>
          <template v-if="percentObj.show">
            <span style="margin: 0 10px">{{ percentObj.title }}</span>
            <el-input
              v-inputLimit="{ limit: 2, min: -100, max: 99999999 }"
              v-model="adjustPercent"
              @input="percentChange"
              style="width: 222px"
            >
              <el-button slot="append">%</el-button>
            </el-input>
          </template>
          <template v-if="monthRangeObj.show">
            <span style="margin: 0 10px">{{ monthRangeObj.title }}</span>
            <el-date-picker
              style="width: 222px"
              v-model="monthRangeData"
              @change="monthRangeChange"
              type="monthrange"
              valueFormat="yyyy-MM-dd HH:mm:ss"
            />
          </template>
        </div>
        <VxeTableTemplate
          style="margin-top: 20px"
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
  import { COLUMNS, FIELD_LIST, CUSTOMER_TYPE_LIST } from './constant/fields';
  import Api from './service/api';
  import VxeTableTemplate from '@/components/VxeTableTemplate/index.vue';
  import { debounce } from '@/utils/util';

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
      percentObj: {
        type: Object,
        default: () => ({
          show: false,
          title: '',
          fromField: '',
          toField: '',
        }),
      },
      monthRangeObj: {
        type: Object,
        default: () => ({
          show: false,
          title: '',
          field: '',
        }),
      },
    },
    components: {
      VxeTableTemplate,
    },
    data() {
      return {
        monthRangeData: null,
        adjustPercent: '',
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
          label: 'name',
          value: 'id',
        },
        productSelectList: [],
        dialogVisible: false,
        params: QUERY_DATA,
        listTypeInfo: {
          buildingsList: [],
          customerTypeList: CUSTOMER_TYPE_LIST,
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
          columns: COLUMNS,
          tableData: [],
        },
        rightTableData: [],
        submitLoading: false,
      };
    },
    watch: {
      query: {
        handler(val) {
          const isGet = this.isGetRightTable && this.query[`${this.formData.data.customerType}IdList`].length !== 0;
          this.$emit('getRightTable', isGet ? val : false);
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
          !Number.isNaN(Number(this.adjustPercent)) &&
            (this.adjustPercent || this.adjustPercent === 0) &&
            this.percentChange(this.adjustPercent);
        },
      },
    },
    methods: {
      debounce,
      ...mapActions('selects', ['getSelectData']),
      handleSelectionChange(rows) {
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
        switch (ev) {
          case 'customerType':
            this.leftDataInit();
            this.handleClick('search', val);
            break;
          default:
            break;
        }
      },
      productSelectChange(val) {
        this.query.productIdList = val.map((item) => item[item.length - 1]);
      },
      monthRangeChange(val) {
        this.monthRangeObj.field.forEach((item, index) => {
          this.$set(this.query, item, val ? val[index] : '');
        });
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
          this.leftTable.loading = true;
          // 如果是房间时的搜索入参
          const _form =
            this.formData.data.customerType !== 'space'
              ? {}
              : {
                  buildingId: this.formData.data.buildingId,
                  roomNo: this.formData.data.roomNo,
                  isExcludeParkLot: true,
                };
          const { data: tableData } = await Api.fetch(
            {
              ...this.params,
              ..._form,
              projectId: useProject().projectId,
            },
            this.formData.data.customerType
          );
          this.leftTable.tableData = tableData?.records || [];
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
      },
      percentChange: debounce(function (v) {
        if (!Number.isNaN(Number(v))) {
          this.rightTableData = this.rightTableData.map((item) => {
            return {
              ...item,
              [this.percentObj.toField]: this.Big(item[this.percentObj.fromField]).times(Number(v)).times(0.01).toFixed(2),
            };
          });
        }
      }),
    },
    created() {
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
  ::v-deep .customerTypeGroup {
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
  ::v-deep .elm-pagination {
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
