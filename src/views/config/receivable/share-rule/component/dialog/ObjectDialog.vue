<template>
  <el-dialog
    title="分摊对象"
    lock-scroll
    class="normal-dialog"
    :visible.sync="objectVisible"
    width="50%"
    @close="handleClick('cancel')"
  >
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
        @handleEvent="handleEvent"
        @handleClick="handleClick"
      />
    </div>
    <!-- <div class="table-content"> -->
    <div class="operate-button">
      <el-button type="primary" @click="objectAddVisible = true">添加/编辑对象</el-button>
      <el-button type="primary" v-if="updateRow.shareRuleType === 'SHTYPE02'" @click="setRadio">设置系数</el-button>
      <!-- <el-button type="default" @click="handleBatchDelete">删除</el-button> -->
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
      max-height="550"
      @pageChange="getTableList"
      @handleClick="handleClick"
      @selection-change="handleSelectRow"
    />
    <object-add-dialog
      v-if="objectAddVisible"
      v-model="objectAddVisible"
      :updateRow="updateRow"
      @refreshTable="refreshTable"
    ></object-add-dialog>
    <radio-set-dialog
      v-if="radioVisible"
      v-model="radioVisible"
      :selectRows="selectRows"
      @refreshTable="refreshTable"
    ></radio-set-dialog>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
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
          buildingsList: [],
          floorList: [],
        },
        formData: {
          ref: null,
          data: {
            buildingId: '',
            floorNo: '',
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
        selectRows: [],
        tableData: [],
        total: 0,
        totalAreas: 0,
        totalShareRatioBase: 0,
        isLoading: false,
        params: QUERY_DATA,
        columns: [],
        operation: [
          // {
          //   label: '操作',
          //   render: (h, { row }) => {
          //     return (
          //       <div>
          //         <el-button type="delete" size="medium" on-click={() => this.handleClick('delete', [row])}>
          //           删除
          //         </el-button>
          //       </div>
          //     );
          //   },
          // },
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
      this.init();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        this.formData.data = {
          ...this.formData.data,
          ...this.updateRow,
        };
        this.getTableList();
        await this.getBuildingList();
        // await this.getFloorList();
      },

      async getTableList(pageParams = {}) {
        const params = {
          ...this.params,
          ...pageParams,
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

      refreshTable() {
        this.formData.data = {
          ...this.formData.data,
          buildingId: '',
          floorNo: '',
          roomNo: '',
        };

        this.getTableList();
      },

      // 勾选框
      handleSelectRow(selection) {
        this.selectRows = selection;
      },

      setRadio() {
        if (this.selectRows.length === 0) {
          this.$message.warning('请先勾选需要设置的分摊对象！');
          return;
        }
        this.radioVisible = true;
      },

      // 批量删除
      handleBatchDelete() {
        if (!this.selectRows.length) {
          this.$message.warning('请选择要删除的数据');
          return;
        }
        this.handleDeleteRow(this.selectRows);
      },

      // 删除和批量删除
      async handleDeleteRow(row = []) {
        const ids = row.map((item) => {
          return item.id;
        });
        await delRelateItem({ ids }, 'deleteRelatedObj');
        await this.getTableList();
      },

      // 获取楼栋列表
      async getBuildingList() {
        this.listTypeInfo.buildingsList = await this.getSelectData({
          apiName: 'buildingsList',
          params: { projectId: this.updateRow?.projectId || useProject().projectId },
          alias: { label: ['name', 'unitName'], value: 'id' },
        });
      },

      // 获取楼层列表
      async getFloorList() {
        this.listTypeInfo.floorList = await this.getSelectData({
          apiName: 'floorList',
          params: { id: this.formData.data.buildingId },
        });
      },
      handleEvent(ev) {
        switch (ev) {
          case 'buildingId':
            if (this.formData.data.buildingId) {
              this.getFloorList();
            } else {
              this.listTypeInfo.floorList = [];
              this.formData.data.floorNo = '';
            }
            break;

          default:
            break;
        }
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
