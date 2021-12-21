<!--
 * @Author: wyf
 * @Date: 2021-11-05 10:00:33
 * @LastEditTime: 2021-12-20 18:19:19
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \collection-system\src\views\rule\share\component\dialog\MeterDialog.vue
-->
<template>
  <el-dialog title="分摊对象" lock-scroll class="normal-dialog" :visible.sync="objectVisible" @close="handleClick('cancel')">
    <div class="dialog-header">
      <span class="dialog-header-title"> {{ updateRow.shareRuleName }} </span>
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
        @handleClick="handleClick"
      />
    </div>
    <!-- <div class="table-content"> -->
    <div class="operate-button">
      <el-button type="primary" @click="objectAddVisible = true">添加</el-button>
      <el-button type="primary" v-if="updateRow.shareRuleType === 'SHTYPE02'" @click="setRadio">设置系数</el-button>
      <el-button type="default" @click="handleDeleteRow">删除</el-button>
    </div>
    <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      总套数：<span class="dialog-header-num">{{ total || 0 }}</span> 套 | 总建筑面积：<span class="dialog-header-num">{{
        totalAreas || 0
      }}</span>
      ㎡
      <div v-if="updateRow.shareRuleType === 'SHTYPE02'">
        | 总系数：<span class="dialog-header-num">{{ totalShareRatioBase || 0 }}</span>
      </div>
    </div>
    <elm-table
      v-loading="isLoading"
      border
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      @pageChange="getTableList"
      @handleClick="handleClick"
      @selection-change="handleSelectRow"
    />
    <object-add-dialog
      v-if="objectAddVisible"
      v-model="objectAddVisible"
      :updateRow="updateRow"
      @refreshTable="getTableList"
    ></object-add-dialog>
    <radio-set-dialog
      v-if="radioVisible"
      v-model="radioVisible"
      :selectRows="selectRows"
      @refreshTable="getTableList"
    ></radio-set-dialog>
  </el-dialog>
</template>

<script lang="jsx">
  import { QUERY_DATA } from '@/store/Enums';
  import { getTableData, delRelateItem } from '../../service/interactors';
  import { OBJECT_LIST } from '../../constant/searchFields';
  import { COLUMNS_AREA, COLUMNS_HOME, COLUMNS_LIST_USAGE } from '../../constant/dialogColumns';
  import ObjectAddDialog from './ObjectAddDialog.vue';
  import RadioSetDialog from './RadioSetDialog.vue';

  export default {
    name: 'MeterDialog',
    components: {
      ObjectAddDialog,
      RadioSetDialog,
    },
    props: {
      updateRow: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {
        objectVisible: true,
        objectAddVisible: false,
        radioVisible: false,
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
            roomNo: '',
            floorNo: '',
            shareRuleId: '',
            projectId: '',
            shareRuleType: '', // 分摊方式
          },
          rules: {},
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
          fieldList: OBJECT_LIST,
        },
        /* ---------------------- table 相关 ---------------------*/
        selectRows: [],
        tableData: [],
        total: 0,
        totalAreas: 0,
        totalShareRatioBase: 0,
        isLoading: false,
        params: QUERY_DATA,
        columns: [],
        operation: [
          {
            label: '操作',
            render: (h, { row }) => {
              return (
                <div>
                  <el-button type="delete" size="medium" on-click={() => this.handleClick('delete', [row])}>
                    删除
                  </el-button>
                </div>
              );
            },
          },
        ],
      };
    },
    watch: {
      'updateRow.shareRuleType': {
        handler(val) {
          switch (val) {
            case 'SHTYPE03': // 按户分摊"
            case 'SHTYPE02': // 按系数分摊
              // this.columns = this.columns.concat(COLUMNS_HOME, this.operation);
              this.columns = [...COLUMNS_HOME, ...this.operation];
              break;

            case 'SHTYPE01': // 按面积分摊
              console.log('SHTYPE01');
              this.columns = [...COLUMNS_AREA, ...this.operation];
              break;
            case 'SHTYPE04': // 按户表用量分摊
              this.columns = [...COLUMNS_LIST_USAGE, ...this.operation];
              break;

            default:
              break;
          }
        },
        immediate: true,
      },
    },
    mounted() {
      this.formData.data = {
        ...this.formData.data,
        ...this.updateRow,
      };
      this.getTableList();
    },
    methods: {
      async getTableList() {
        const params = {
          ...this.params,
          ...this.formData.data,
        };
        this.isLoading = true;
        const { records, total, totalAreas, totalShareRatioBase } = await getTableData(params, 'getRelatedObjPage');
        this.isLoading = false;
        this.tableData = records;
        this.total = total;
        this.totalAreas = totalAreas;
        this.totalShareRatioBase = totalShareRatioBase;
      },

      // 勾选框
      handleSelectRow(selection) {
        this.selectRows = selection;
      },

      setRadio() {
        if (this.selectRows.length === 0) {
          this.$message.warning('请勾选需要设置的行');
          return;
        }
        this.radioVisible = true;
      },

      // 删除和批量删除
      async handleDeleteRow(row = []) {
        const rows = row.length ? row : this.selectRows;
        const ids = rows.map((item) => {
          return item.id;
        });
        await delRelateItem({ ids }, 'deleteRelatedObj');
        await this.getTableList();
      },

      // 统一事件
      async handleClick(evName, row) {
        switch (evName) {
          case 'search':
            this.getTableList();
            break;
          case 'reset':
            await this.formData.ref.resetFields();
            await this.getTableList();
            break;
          case 'delete':
            this.handleDeleteRow(row);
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
      // &-account {
      //   font-size: 12px;
      //   .dialog-header-num {
      //     color: #2d73da;
      //   }
      // }
    }
    .sub-descript {
      div {
        display: inline;
        .dialog-header-num {
          color: #2d73da;
        }
      }
    }
  }
</style>
