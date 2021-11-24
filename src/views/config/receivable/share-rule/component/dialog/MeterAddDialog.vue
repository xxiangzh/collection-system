<!--
 * @Author: wyf
 * @Date: 2021-11-05 10:00:33
 * @LastEditTime: 2021-11-23 18:26:09
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \collection-system\src\views\rule\share\component\dialog\MeterDialog.vue
-->
<template>
  <el-dialog
    title="添加仪表"
    class="normal-dialog"
    custom-class="reset-style"
    lock-scroll
    append-to-body
    width="1200px"
    :visible.sync="meterAddVisible"
    @close="handleClick('cancel')"
  >
    <div>
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        :btnList="formData.btnList"
        inline
        label-position="left"
        label-width="auto"
      />
    </div>
    <elm-table
      v-loading="isLoading"
      border
      @pageChange="getTableList"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      @handleClick="handleClick"
    />
  </el-dialog>
</template>

<script>
  // import { QUERY_DATA } from '@/store/Enums';
  import { COLUMNS_METER_ADD_LIST } from '../../constant/dialogColumns';
  import { getTableData } from '../../service/interactors';
  import { METER_ADD_LIST } from '../../constant/searchFields.js';

  export default {
    name: 'DialogForm',
    props: {
      //   tableData: {
      //     type: Array,
      //     default: () => [],
      //   },
    },
    data() {
      return {
        meterAddVisible: true,
        /* ---------------------- search 相关 ---------------------*/
        listTypeInfo: {
          companyList: [],
          cityList: [],
          projectManageList: [],
          projectList: [],
          buildingsList: [],
        },
        formData: {
          ref: null,
          data: {
            spaceName: '',
            meterNo: '',
            meterType: '',
          },
          rules: {},
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
          fieldList: METER_ADD_LIST,
        },
        /* ---------------------- table 相关 ---------------------*/
        tableData: [],
        total: 0,
        isLoading: false,
        params: {
          pageNo: 1,
          pageSize: 100,
        },
        columns: COLUMNS_METER_ADD_LIST,
      };
    },
    mounted() {
      this.getTableList();
    },
    methods: {
      getTableList() {
        const params = {
          ...this.params,
          ...this.formData.data,
          projectId: 1416,
        };
        this.isLoading = true;
        const { records, total } = getTableData(params, 'getRelatedMeter');
        this.isLoading = false;
        this.tableData = records;
        this.total = total;
      },
      // getTableList() {},
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            this.getTableList();
            break;
          case 'reset':
            await this.formData.ref.resetFields();
            this.getTableList();
            break;
          case 'cancel':
            // this.formData.ref.resetFields();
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
  .normal-dialog {
    .dialog-header {
      display: flex;
      justify-content: space-between;
      height: 30px;
      &-title {
        color: #1b355a;
        font-size: 16px;
        font-weight: 600;
        margin-left: 14px;
      }
      &-account {
        font-size: 12px;
        .dialog-header-num {
          color: #2d73da;
        }
      }
    }
  }
</style>
