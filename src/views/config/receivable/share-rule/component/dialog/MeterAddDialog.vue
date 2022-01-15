<!--
 * @Author: wyf
 * @Date: 2021-11-05 10:00:33
 * @LastEditTime: 2022-01-15 11:31:42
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
        @handleClick="handleClick"
      />
    </div>
    <elm-table
      v-loading="isLoading"
      border
      :columns="columns"
      :data="tableData"
      :highlight-current-row="false"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      max-height="550"
      @handleClick="handleClick"
      @pageChange="getTableList"
      @selection-change="handleSelectRow"
    />
    <span slot="footer" class="flex-center">
      <el-button type="primary" v-preventReClick @click="handleClick('save')">保 存</el-button>
      <el-button @click="handleClick('cancel')">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { QUERY_DATA } from '@/store/Enums';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { COLUMNS_METER_ADD_LIST } from '../../constant/dialogColumns';
  import { getTableData, saveAddRelation } from '../../service/interactors';
  import { METER_ADD_LIST } from '../../constant/searchFields.js';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {
        meterAddVisible: true,
        /* ---------------------- search 相关 ---------------------*/
        listTypeInfo: {
          meterTypeList: [],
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
        params: QUERY_DATA,
        columns: COLUMNS_METER_ADD_LIST,
        selectRows: [],
      };
    },
    mounted() {
      this.init();
    },
    methods: {
      async init() {
        this.formData.data = {
          ...this.formData.data,
          projectId: this.updateRow.projectId,
          shareRuleId: this.updateRow.shareRuleId,
        };
        this.listTypeInfo.meterTypeList = await useDictionary('METTP');
        await this.getTableList();
      },
      async getTableList() {
        const params = {
          ...this.params,
          ...this.formData.data,
        };
        this.isLoading = true;
        const { records, total } = await getTableData(params, 'getOriginMeter');
        this.isLoading = false;
        this.tableData = records;
        this.total = total;
      },
      handleSelectRow(selection) {
        this.selectRows = selection;
      },
      async handleSave() {
        if (!this.selectRows?.length) {
          this.$message.warning('请选择需要添加的仪表');
          return;
        }
        const meterIds = this.selectRows.map((item) => item.meterId);
        const params = {
          shareRuleId: this.updateRow.shareRuleId,
          meterIds,
        };
        await saveAddRelation(params, 'addRelatedMeter');
        this.$emit('refreshTable');
        this.$emit('input', false);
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
          case 'save':
            await this.handleSave();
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
