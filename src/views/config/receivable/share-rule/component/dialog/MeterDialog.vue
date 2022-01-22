<!--
 * @Author: wyf
 * @Date: 2021-11-05 10:00:33
 * @LastEditTime: 2022-01-13 10:39:30
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \collection-system\src\views\rule\share\component\dialog\MeterDialog.vue
-->
<template>
  <el-dialog title="仪表列表" lock-scroll class="normal-dialog" :visible.sync="meterVisible" @close="handleClick('cancel')">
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
    <div class="table-content">
      <div class="operate-button">
        <el-button type="primary" @click="meterAddVisible = true">添加</el-button>
        <el-button type="default" @click="handleBatchDelete">删除</el-button>
      </div>
      <div class="table" v-loading="isLoading">
        <elm-table
          border
          :columns="columns"
          :data="tableData"
          :total="total"
          :listQuery.sync="params"
          :queryParams="GLOBAL.queryField"
          :highlight-current-row="false"
          max-height="550"
          @pageChange="getTableList"
          @selection-change="handleSelectRow"
        />
      </div>
    </div>
    <meter-add-dialog
      v-if="meterAddVisible"
      v-model="meterAddVisible"
      :updateRow="updateRow"
      @refreshTable="getTableList"
    ></meter-add-dialog>
  </el-dialog>
</template>

<script lang="jsx">
  import { QUERY_DATA } from '@/store/Enums';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import ElmPopover from '@/components/Elm-popover/index.vue';
  import { getTableData, delRelateItem } from '../../service/interactors';
  import { METER_LIST } from '../../constant/searchFields';
  import { COLUMNS_METER_LIST } from '../../constant/dialogColumns';
  import MeterAddDialog from './MeterAddDialog.vue';

  export default {
    name: 'MeterDialog',
    components: {
      MeterAddDialog,
    },
    props: {
      updateRow: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {
        meterVisible: true,
        meterAddVisible: false,
        /* ---------------------- search 相关 ---------------------*/
        listTypeInfo: {
          meterTypeList: [],
        },
        formData: {
          ref: null,
          data: {
            shareRuleId: '1',
            meterNo: '',
            meterType: '',
          },
          rules: {},
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
          fieldList: METER_LIST,
        },
        /* ---------------------- table 相关 ---------------------*/
        tableData: [],
        total: 0,
        isLoading: false,
        params: QUERY_DATA,
        columns: [
          ...COLUMNS_METER_LIST,
          {
            label: '操作',
            render: (h, { row, $index }) => {
              return (
                <div>
                  <ElmPopover uniqueId={$index} on-confirm={() => this.handleDeleteRow([row])} />
                </div>
              );
            },
          },
        ],
      };
    },
    computed: {},
    mounted() {
      this.init();
    },
    methods: {
      async init() {
        this.formData.data = {
          ...this.formData.data,
          ...this.updateRow,
        };
        this.listTypeInfo.meterTypeList = await useDictionary('METTP');
        await this.getTableList();
      },
      // 获取关联仪表列表
      async getTableList() {
        const params = {
          ...this.params,
          ...this.formData.data,
        };
        this.isLoading = true;
        const { records, total } = await getTableData(params, 'getRelatedMeter');
        this.isLoading = false;
        this.tableData = records;
        this.total = total;
      },
      refreshTable() {
        this.formData.data = {
          ...this.formData.data,
          shareRuleId: '1',
          meterNo: '',
          meterType: '',
        };
        this.getTableList();
      },

      // 勾选框
      handleSelectRow(selection) {
        this.selectRows = selection;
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
        this.params.pageNo = 1;
        const ids = row.map((item) => {
          return item.id;
        });
        await delRelateItem({ ids }, 'delRelatedMeter');
        await this.getTableList();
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
