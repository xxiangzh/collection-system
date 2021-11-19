<!--
 * @Author: wyf
 * @Date: 2021-11-05 10:00:33
 * @LastEditTime: 2021-11-12 15:18:58
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \collection-system\src\views\rule\share\component\dialog\MeterDialog.vue
-->
<template>
  <el-dialog title="分摊对象" lock-scroll class="normal-dialog" :visible.sync="objectVisible" @close="handleClick('cancel')">
    <div class="dialog-header">
      <span class="dialog-header-title"> 北12期12栋1单元公摊电费方案 </span>
    </div>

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
    <!-- <div class="table-content"> -->
    <div class="operate-button">
      <el-button type="primary" @click="change">添加</el-button>
      <el-button type="default">删除</el-button>
    </div>
    <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      总套数：<span class="dialog-header-num">5000</span> 套 | 总建筑面积：<span class="dialog-header-num">5000</span> ㎡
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
    <!-- </div> -->
    <object-add-dialog v-if="objectAddVisible" v-model="objectAddVisible"></object-add-dialog>
  </el-dialog>
</template>

<script>
  import { getTableData } from '../../service/interactors';
  import { OBJECT_LIST } from '../../constant/searchFields';
  import { COLUMNS_AREA, COLUMNS_HOME, COLUMNS_LIST_USAGE } from '../../constant/dialogColumns';
  import ObjectAddDialog from './ObjectAddDialog.vue';

  export default {
    name: 'MeterDialog',
    components: {
      ObjectAddDialog,
    },
    props: {
      //   tableData: {
      //     type: Array,
      //     default: () => [],
      //   },
    },
    data() {
      return {
        objectVisible: true,
        objectAddVisible: false,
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
            isEmpty: '',
            roomNo: '',
            shareRuleId: '',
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
        columns: COLUMNS_AREA,
      };
    },
    watch: {
      'form.type': {
        handler(val) {
          switch (val) {
            case 'SHTYPE03': // 按户分摊"
              this.columns = this.roomList.concat(COLUMNS_HOME, this.operation);
              break;

            case 'SHTYPE01': // 按面积分摊
              this.columns = this.roomList.concat(COLUMNS_AREA, this.operation);
              break;
            case 'SHTYPE04' || 'SHTYPE02': // 按户表用量分摊
              this.columns = this.roomList.concat(COLUMNS_LIST_USAGE, this.operation);
              break;
            // case 'SHTYPE02': // 按权重分摊
            // this.columns = this.roomList.concat(this.weightColumn, COLUMNS_WEIGHT, this.operation);
            // break;

            default:
              break;
          }
        },
      },
    },
    mounted() {
      this.getTableList();
    },
    methods: {
      change() {
        this.objectAddVisible = true;
      },
      getTableList() {
        const params = {
          ...this.params,
          ...this.formData.data,
        };
        this.isLoading = true;
        const { records, total } = getTableData(params, 'getRelatedObjPage');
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
