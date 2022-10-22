<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="1300px"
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
              <el-input v-model="formData.roomNo" placeholder="请输入房号或客户名" style="margin-right: 10px" />
              <el-button type="primary" @click="handleClick">查询</el-button>
            </div>
          </template>
        </elm-form>
        <elm-table
          border
          :columns="leftTableColumns"
          :data="leftTable.tableData"
          :highlight-current-row="false"
          :total="leftTable.total"
          :listQuery.sync="params"
          :queryParams="GLOBAL.queryField"
          @pageChange="() => customerTypeChange(customerType)"
          row-key="chargeObjectId"
          :background="false"
          :pager-count="5"
          :max-height="customerType === 'room' ? 485 : 585"
          @selection-change="handleSelectionChange"
          ref="multipleTable"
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
          <span style="margin: 0 10px" v-show="dialogData.feeTypeLabel">费用类型</span>
          <el-input :value="dialogData.feeTypeLabel" v-show="dialogData.feeTypeLabel" disabled style="width: 240px" />
        </div>
        <VxeTableTemplate
          style="margin-top: 14px"
          :table-data="rightTable.tableData"
          :is-loading="rightTable.loading"
          :pad="15"
          :max_height="630"
          :isShowPager="false"
        >
          <template #top>
            <template v-for="item in rightTable.tableColumns">
              <vxe-column v-if="item.type === 'input'" :title="item.title" :key="item.field">
                <template #default="{ row }">
                  <el-input v-model="row[item.field]" />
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
    props: ['dialogData', 'alias'],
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
        query: {
          productIdList: [],
          buildingIdList: [],
          chargeObjectIdList: [],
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
          data: {
            buildingId: '',
            roomNo: '',
          },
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
        rightTable: {
          tableData: [],
          loading: false,
          tableColumns: [
            {
              title: '物业项目',
              field: 'projectName',
            },
            {
              title: '楼栋单元',
              field: 'buildUnit',
            },
            {
              title: '房间号',
              field: 'chargeObjectName',
            },
            {
              title: '客户名称',
              field: 'customerName',
            },
            {
              title: '收费项',
              field: 'productName',
            },
            {
              title: '应收月份',
              field: 'receivableMonth',
            },
            {
              title: '金额',
              field: this.alias?.amount ?? 'amount',
            },
            {
              title: '调整金额',
              field: this.alias?.adjustAmount ?? 'adjustAmount',
              type: 'input',
            },
          ],
        },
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
          this.rightTable.loading = true;
          console.log('this.query', this.query);
          this.$emit('getRightTable', this.query);
        },
        deep: true,
      },
      'dialogData.rightTableData': {
        handler(val) {
          this.rightTable.loading = false;
          this.rightTable.tableData = JSON.parse(JSON.stringify(val));
        },
        deep: true,
        immediate: true,
      },
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      handleSelectionChange(rows) {
        if (this.customerType === 'building') {
          this.query.buildingIdList = rows.map((i) => i.id);
          this.query.chargeObjectIdList = [];
        } else {
          this.query.buildingIdList = [];
          this.query.chargeObjectIdList = rows.map((i) => i.chargeObjectId);
        }
      },
      async customerTypeChange(val) {
        this.query.chargeObjectIdList = [];
        this.query.buildingIdList = [];

        try {
          const { data: tableData } = await Api.baseApi(
            {
              ...this.params,
              ...this.formData.data,
              projectId: useProject().projectId,
            },
            val
          );
          this.leftTable.tableData = tableData?.records || [];
          this.leftTable.total = tableData?.total || 0;
        } catch (error) {
          console.log(error);
          this.leftTable.tableData = [];
        }
      },
      productSelectChange() {
        this.query.productIdList = this.$refs.productSelect.getCheckedNodes(true).map((item) => item.value);
      },

      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            try {
              // this.$message.success('操作成功');
              // this.handleClick('cancel');
              this.$emit('onSubmit', this.rightTable.tableData);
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
        this.listTypeInfo.buildingsList = await this.getSelectData({
          apiName: 'buildingsList',
          params: { projectId: useProject().projectId },
          keepRest: true,
        });
        this.productSelectList = await this.getSelectData({
          apiName: 'feeCategoriesProducts',
          params: { projectId: useProject().projectId },
          keepRest: true,
          format: false,
        });
        this.customerTypeChange(this.customerType);
        // for (let index = 0; index < 10000; index++) {
        //   this.rightTable.tableData.push({
        //     projectName: '1',
        //     chargeObjectName: '1',
        //     roomNo: '1',
        //     customerName: '1',
        //     productName: '1',
        //     receivableMonth: '1',
        //     amount: '1',
        //   });
        // }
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
