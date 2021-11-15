<!--
 * @Author: wyf
 * @Date: 2021-11-05 10:00:33
 * @LastEditTime: 2021-11-12 15:28:49
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \collection-system\src\views\rule\share\component\dialog\MeterDialog.vue
-->
<template>
  <el-dialog
    title="添加分摊对象"
    lock-scroll
    class="normal-dialog"
    custom-class="reset-style"
    append-to-body
    :visible.sync="objectAddVisible"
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
  import { getTableData } from '../../service/interactors';
  import { OBJECT_LIST } from '../../constant/searchFields';
  import { COLUMNS_USAGE_ADD, COLUMNS_OTHER_ADD } from '../../constant/dialogColumns';

  export default {
    name: 'MeterDialog',
    components: {},
    props: {
      //   tableData: {
      //     type: Array,
      //     default: () => [],
      //   },
    },
    data() {
      return {
        objectAddVisible: true,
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
            buildingName: '',
            floorNo: '',
            isEmpty: '',
            projectId: '3',
            roomNo: '',
          },
          rules: {},
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
          fieldList: OBJECT_LIST,
        },
        /* ---------------------- table 相关 ---------------------*/
        tableData: [],
        total: 0,
        isLoading: false,
        params: {
          pageNo: 1,
          pageSize: 100,
        },
        columns: [
          {
            type: 'selection',
          },
          {
            label: '楼栋单元',
            prop: 'projectName',
            // width: 50,
            showOverflowTooltip: true,
          },
          {
            label: '楼层',
            prop: 'projectName',
            // width: 120,
            showOverflowTooltip: true,
          },
          {
            label: '房间号',
            prop: 'projectName',
            // width: 300,
            showOverflowTooltip: true,
          },
          {
            label: '建筑面积',
            prop: 'projectName',
            // width: 80,
            showOverflowTooltip: true,
          },
          {
            label: '空置房',
            prop: 'projectName',
            // width: 170,
            showOverflowTooltip: true,
          },
        ],
      };
    },
    watch: {
      'form.type': {
        handler(val) {
          switch (val) {
            case 'SHTYPE04' || 'SHTYPE02': // 按户表用量分摊
              this.columns = COLUMNS_USAGE_ADD;
              break;

            default:
              this.columns = COLUMNS_OTHER_ADD;
              break;
          }
        },
      },
    },
    mounted() {
      this.getTableList();
    },
    methods: {
      getTableList() {
        const params = {
          ...this.params,
          ...this.formData.data,
        };
        this.isLoading = true;
        const { records, total } = getTableData(params, 'getOriginalObjPage');
        this.isLoading = false;
        this.tableData = records;
        this.total = total;
      },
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
            this.formData.ref.resetFields();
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
        // margin-left: 14px;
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
