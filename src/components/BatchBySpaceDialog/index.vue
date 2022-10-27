<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    :width="dialogWidth"
    top="50px"
  >
    <div style="display: flex">
      <div style="margin-right: 20px; width: 380px">
        <elm-form
          :ref-obj.sync="formData.ref"
          :data="formData.data"
          :field-list="fieldList"
          :rules="{}"
          :list-type-info="listTypeInfo"
          label-position="left"
          label-width="135px"
        >
          <template v-slot:form-customerType>
            <div class="customerTypeGroup">
              <el-radio-group v-model="customerType" @change="customerTypeChange">
                <el-radio-button v-for="item in customerTypeList" :key="item.value" :label="item.value">
                  {{ item.label }}
                </el-radio-button>
              </el-radio-group>
            </div>
          </template>
          <template v-slot:form-roomNo>
            <div style="display: flex; width: 240px">
              <el-input v-model="formData.data.roomNo" placeholder="请输入房号或客户名" style="margin-right: 10px" />
              <el-button type="primary" @click="handleClick('search', customerType)">查询</el-button>
            </div>
          </template>
        </elm-form>
        <elm-table
          border
          ref="leftTable"
          :columns="leftTableColumns"
          :data="leftTable.tableData"
          :highlight-current-row="false"
          :total="leftTable.total"
          :listQuery.sync="params"
          :queryParams="GLOBAL.queryField"
          @pageChange="() => handleClick('search', customerType)"
          row-key="id"
          :background="false"
          :pager-count="5"
          :max-height="customerType === 'room' ? 485 : 585"
          @selection-change="handleSelectionChange"
          v-loading="leftTable.loading"
          :reserve-selection="true"
        />
      </div>
      <div style="flex: 1">
        <div style="display: flex; align-items: center">
          <span style="margin-right: 10px">收费项</span>
          <el-cascader
            @change="productSelectChange"
            ref="productSelect"
            style="width: 240px"
            :options="productSelectList"
            :props="productListProps"
            collapse-tags
            clearable
          />
          <template v-if="dialogData.data.feeTypeLabel">
            <span style="margin: 0 10px">费用类型</span>
            <el-input :value="dialogData.data.feeTypeLabel" disabled style="width: 240px" />
          </template>
        </div>
        <VxeTableTemplate
          style="margin-top: 14px"
          :table-data="rightTableData"
          :is-loading="rightTable.loading"
          :pad="15"
          :maxHeight="630"
          :isShowPager="false"
          row-key="id"
        >
          <template #top>
            <template v-for="item in rightTable.tableColumns">
              <vxe-column v-if="item.type === 'input'" :title="item.title" :key="item.field">
                <template #default="{ row }">
                  <el-input v-model="row[item.field]" v-inputLimit="item.inputLimitProps" />
                </template>
              </vxe-column>
              <vxe-column v-else :field="item.field" :title="item.title" :key="item.field" />
            </template>
          </template>
        </VxeTableTemplate>
      </div>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick>提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { QUERY_DATA } from '@/store/Enums';
  import { useProject } from '@/hooks/event/useProject';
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
    },
    components: {
      VxeTableTemplate,
    },
    data() {
      const commonField = {
        label: '请选择客户群',
        value: 'customerType',
        type: 'slot',
      };
      const BUILDING_COLUMNS = [
        {
          type: 'selection',
          width: 50,
          reserveSelection: true,
        },
        {
          label: '序号',
          type: 'index',
          width: 50,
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
      ];
      const ROOM_COLUMNS = [
        {
          type: 'selection',
          width: 50,
          reserveSelection: true,
        },
        {
          label: '序号',
          type: 'index',
          width: 50,
        },
        {
          label: '楼栋单元',
          prop: 'buildingName',
          showOverflowTooltip: true,
          render: (h, { row }) => (
            <span>
              {row.buildingName}
              {row.buildingUnitName}
            </span>
          ),
        },
        {
          label: '房间号',
          prop: 'roomNo',
          showOverflowTooltip: true,
        },
      ];
      return {
        isGetRightTable: false,
        query: {
          productIdList: [],
          buildingIdList: [],
          spaceIdList: [],
        },
        productListProps: {
          multiple: true,
          children: 'products',
          label: 'name',
          value: 'id',
        },
        productSelectList: [],
        dialogVisible: false,
        customerType: 'building',
        params: QUERY_DATA,
        customerTypeList: {
          building: {
            label: '楼栋单元号',
            value: 'building',
          },
          room: {
            label: '房间号',
            value: 'room',
          },
        },
        listTypeInfo: {
          buildingsList: [],
        },
        formData: {
          ref: null,
          data: {},
          fieldList: {
            building: [commonField],
            room: [
              commonField,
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
                },
              },
              {
                label: '房间号',
                value: 'roomNo',
                type: 'slot',
              },
            ],
          },
        },
        leftTable: {
          total: 0,
          loading: false,
          columns: {
            building: BUILDING_COLUMNS,
            room: ROOM_COLUMNS,
          },
          tableData: [],
        },
        rightTableData: [],
      };
    },
    computed: {
      fieldList() {
        return this.formData.fieldList[`${this.customerType}`];
      },
      leftTableColumns() {
        return this.leftTable.columns[`${this.customerType}`];
      },
    },
    watch: {
      query: {
        handler() {
          const isGet =
            this.isGetRightTable &&
            ((this.customerType === 'room' && this.query.spaceIdList.length !== 0) ||
              (this.customerType === 'building' && this.query.buildingIdList.length !== 0));
          this.$emit('getRightTable', isGet ? this.query : false);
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
        if (this.customerType === 'building') {
          this.query.spaceIdList = [];
          this.query.buildingIdList = rows.map((i) => i.id);
        } else {
          this.query.buildingIdList = [];
          this.query.spaceIdList = rows.map((i) => i.id);
        }
      },
      async customerTypeChange(type) {
        this.dataInit();
        this.handleClick('search', type);
      },
      productSelectChange() {
        this.query.productIdList = this.$refs.productSelect.getCheckedNodes(true).map((item) => item.value);
      },
      // 数据初始化
      dataInit() {
        this.query.spaceIdList = [];
        this.query.buildingIdList = [];
        this.rightTableData = [];
        this.leftTable.tableData.length > 0 && this.$refs.leftTable.clearSelection();
        this.isGetRightTable = false;
        this.params = QUERY_DATA;
        this.formData.data = {
          buildingId: '',
          roomNo: '',
        };
      },

      // 处理表单点击事件
      async handleClick(evName, type) {
        switch (evName) {
          case 'search':
            try {
              this.leftTable.loading = true;
              const { data: tableData } = await Api.baseApi(
                {
                  ...this.params,
                  ...this.formData.data,
                  projectId: useProject().projectId,
                },
                type
              );
              this.leftTable.tableData = tableData?.records || [];
              this.leftTable.total = tableData?.total || 0;
              this.leftTable.loading = false;
            } catch (error) {
              console.log(error);
              this.leftTable.loading = false;
              this.leftTable.tableData = [];
            }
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
    },
    created() {
      this.$nextTick(async () => {
        this.dialogVisible = true;
        this.dataInit();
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
        this.customerTypeChange(this.customerType);
      });
    },
  };
</script>
<style lang="scss" scoped>
  ::v-deep .customerTypeGroup {
    width: 240px;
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
