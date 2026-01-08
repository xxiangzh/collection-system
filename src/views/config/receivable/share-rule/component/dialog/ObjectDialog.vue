<template>
  <el-dialog
    title="分摊对象"
    lock-scroll
    class="normal-dialog"
    :visible.sync="objectVisible"
    width="950px"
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
    <div class="operate-button flex-between">
      <div>
        <el-button
          type="primary"
          @click="
            addType = '';
            objectAddVisible = true;
          "
          v-if="updateRow.shareRuleType !== 'WEIGHT'"
        >
          添加/编辑对象
        </el-button>
        <template v-else>
          <el-button
            type="primary"
            @click="
              addType = 'add';
              objectAddVisible = true;
            "
          >
            批量添加分摊对象
          </el-button>
          <el-button
            type="primary"
            @click="
              addType = 'del';
              objectAddVisible = true;
            "
          >
            批量删除分摊对象
          </el-button>
        </template>
        <el-button type="primary" @click="setRadio" v-if="updateRow.shareRuleType === 'WEIGHT'">设置自动系数</el-button>
        <el-button type="default" @click="handleExport">导出</el-button>
      </div>
      <div>
        空置房参与分摊：
        <el-radio-group :value="updateRow.isExcludeEmpty" disabled>
          <el-radio v-for="(i, index) in listTypeInfo.reverseOrList" :key="index" :label="i.value">{{ i.label }}</el-radio>
        </el-radio-group>
      </div>
    </div>
    <div class="sub-descript">
      <svg-icon name="warning"></svg-icon>
      总套数：<span class="dialog-header-num">{{ total || 0 }}</span> 套 | 总建筑面积：<span class="dialog-header-num">{{
        totalAreas || 0
      }}</span>
      ㎡
      <div>
        | 总系数：<span class="dialog-header-num">{{ totalShareRatioBase || 0 }}</span>
      </div>
    </div>
    <elm-vxe-table
      v-loading="isLoading"
      border
      :columns="columns"
      :data="tableData"
      :total="total"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      max-height="550"
      :showPagination="false"
      @pageChange="getTableList"
      @handleClick="handleClick"
    />
    <!-- :listQuery.sync="params" -->
    <!-- @selection-change="handleSelectRow" -->
    <object-add-dialog
      v-if="objectAddVisible"
      v-model="objectAddVisible"
      :updateRow="updateRow"
      @refreshTable="refreshTable"
      :addType="addType"
      @addTypeSave="
        addTypeList = $event;
        dialogAddTypeVisible = true;
      "
    ></object-add-dialog>
    <dialog-add-type
      v-if="dialogAddTypeVisible"
      v-model="dialogAddTypeVisible"
      :updateRow="updateRow"
      @refreshTable="
        () => {
          objectAddVisible = false;
          refreshTable();
        }
      "
      :addType="addType"
      :addTypeList="addTypeList"
    ></dialog-add-type>
    <radio-set-dialog
      v-if="radioVisible"
      v-model="radioVisible"
      :shareRuleId="updateRow.shareRuleId"
      @refreshTable="refreshTable"
    ></radio-set-dialog>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { getTableData, fetch } from '../../service/interactors';
  import { OBJECT_LIST } from '../../constant/searchFields';
  import columnsObj from '../../constant/dialogColumns';
  import ObjectAddDialog from './ObjectAddDialog.vue';
  import DialogAddType from './DialogAddType.vue';
  import RadioSetDialog from './RadioSetDialog.vue';
  import { REVERSE_OR } from '../../constant/enums';

  export default {
    name: 'MeterDialog',
    components: {
      ObjectAddDialog,
      RadioSetDialog,
      DialogAddType,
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
        dialogAddTypeVisible: false,
        radioVisible: false,
        /* ---------------------- search 相关 ---------------------*/
        listTypeInfo: {
          buildingsList: [],
          floorList: [],
          reverseOrList: REVERSE_OR,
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
        // selectRows: [],
        handNewRate: 0,
        tableData: [],
        total: 0,
        totalAreas: 0,
        totalShareRatioBase: 0,
        isLoading: false,
        // params: QUERY_DATA,
        columns: [],

        addType: '',
        addTypeList: [],
      };
    },
    watch: {
      'updateRow.shareRuleType': {
        handler(val) {
          if (!val) return;
          this.columns = [...columnsObj.COLUMNS];
          switch (val) {
            case 'HOUSE': // 按户分摊"
              // case 'WEIGHT': // 按系数分摊
              //   this.columns = [...columnsObj.COLUMNS];
              this.columnsFilter();
              break;

            case 'AREA': // 按面积分摊
              this.columnsFilter();
              const areaItem = {
                label: '建筑面积',
                prop: 'buildArea',
                showOverflowTooltip: true,
              };
              this.columns.splice(3, 0, areaItem);
              break;
            case 'METER_USAGE': // 按户表用量分摊
              this.columnsFilter();
              const useAgeItem = {
                label: '用量',
                prop: 'useQuantity',
                showOverflowTooltip: true,
              };
              this.columns.splice(3, 0, useAgeItem);
              break;

            default:
              break;
          }
        },
        immediate: true,
      },
      'formData.data.buildingId': {
        handler(val) {
          if (!val) {
            this.listTypeInfo.floorList = [];
          }
          OBJECT_LIST.map((item) => {
            if (item.value === 'roomNo') {
              item.el.disabled = !val;
            }
            return item;
          });
        },
        immediate: true,
      },
    },
    mounted() {
      columnsObj.sendThis(this);
      this.init();
    },
    methods: {
      ...mapActions('upload', ['exportFile']),
      ...mapActions('selects', ['getSelectData']),
      columnsFilter() {
        this.columns = columnsObj.COLUMNS.filter((i) => !['分摊系数', '自动系数', '手动系数', '复合系数'].includes(i.label));
      },
      async init() {
        this.formData.data = {
          ...this.formData.data,
          ...this.updateRow,
        };
        this.getTableList();
        await this.getBuildingList();
      },

      async getTableList(pageParams = {}) {
        const params = {
          // ...this.params,
          ...pageParams,
          ...this.formData.data,
          pageNo: 1,
          pageSize: 100000, // 与后端沟通，先将pageSize设置为100000，模拟去除分页
        };
        this.isLoading = true;
        const { records, total, totalAreas, totalShareRatioBase } = await getTableData(params, 'getRelatedObjPage');
        this.isLoading = false;
        // this.tableData = records;
        this.tableData = records.map((el) => {
          el.isEdit = false;
          return el;
        });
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
      async handleRate(row) {
        console.log(row, 'row');
        await fetch(
          {
            chargeObjectId: row.chargeObjectId,
            chargeObjectType: row.chargeObjectType,
            shareRuleId: row.shareRuleId,
            handRate: this.handNewRate,
          },
          'updateHandRate'
        );
        this.getTableList();
      },

      setRadio() {
        // this.selectRows = this.tableData;
        this.radioVisible = true;
      },

      // 获取楼栋列表
      async getBuildingList() {
        this.listTypeInfo.buildingsList = await this.getSelectData({
          apiName: 'buildingsList',
          params: { projectId: this.updateRow?.projectId || useProject().projectId },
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

      async handleExport() {
        const params = {
          ...this.formData.data,
        };
        await this.exportFile({ ...params, typeName: 'share-rule-export-related-obj' });
      },

      // 统一事件
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            this.getTableList();
            break;
          case 'reset':
            await this.formData.ref.resetFields();
            await this.getTableList();
            break;
          case 'cancel':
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
        color: $--color-text-primary;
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
