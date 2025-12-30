<!--
 * @Author: wyf
 * @Date: 2021-11-05 10:00:33
 * @LastEditTime: 2022-01-13 10:39:30
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \collection-system\src\views\rule\share\component\dialog\MeterDialog.vue
-->
<template>
  <el-dialog
    title="仪表列表"
    lock-scroll
    class="normal-dialog"
    :visible.sync="meterVisible"
    @close="handleClick('cancel')"
    width="1200px"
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
        @handleClick="handleClick"
      />
    </div>
    <div class="table-content">
      <div class="operate-button">
        <el-button type="primary" @click="meterAddVisible = true">添加</el-button>
        <el-button type="default" @click="handleBatchDelete">删除</el-button>
        <el-button type="default" @click="handleExport">导出</el-button>
      </div>
      <div class="table" v-loading="isLoading">
        <elm-table
          border
          :columns="columns"
          :data="tableData"
          :highlight-current-row="false"
          max-height="550"
          @selection-change="handleSelectRow"
          :showPagination="false"
        />
      </div>
    </div>
    <meter-add-dialog
      v-if="meterAddVisible"
      v-model="meterAddVisible"
      :updateRow="updateRow"
      @refreshTable="refreshTable"
    ></meter-add-dialog>
    <span slot="footer" class="flex-center">
      <el-button type="primary" v-preventReClick @click="handleClick('save')">保 存</el-button>
      <el-button @click="handleClick('cancel')">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import ElmPopover from '@/components/Elm-popover/index.vue';
  import { getTableData, delRelateItem, saveAddRelation } from '../../service/interactors';
  import { METER_LIST } from '../../constant/searchFields';
  import { COLUMNS_METER_LIST } from '../../constant/dialogColumns';
  import MeterAddDialog from './MeterAddDialog.vue';
  import Api from '../../service/api';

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
          prices: [],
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
        tableDataInit: [],
        isLoading: false,
        params: {
          pageNo: 1,
          pageSize: 1000,
        },
        columns: [
          ...COLUMNS_METER_LIST,
          {
            label: '单价',
            prop: 'price',
            width: 140,
            render: (h, { row }) => {
              return (
                <el-select v-model={row.shareRulePriceId} placeholder="请选择单价" size="mini">
                  {this.listTypeInfo.prices.map((item) => {
                    return <el-option key={item.id} label={`${item.price}`} value={item.id}></el-option>;
                  })}
                </el-select>
              );
            },
          },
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
    created() {
      this.init();
    },
    methods: {
      ...mapActions('upload', ['exportFile']),
      async init() {
        this.formData.data = {
          ...this.formData.data,
          ...this.updateRow,
        };
        this.getTableList();
        useDictionary('METTP').then((data) => {
          this.listTypeInfo.meterTypeList = data;
        });
        Api.baseApi({ id: this.updateRow.projectId }, 'getPrice').then(({ data }) => {
          this.listTypeInfo.prices = data;
        });
      },
      // 获取关联仪表列表
      async getTableList() {
        const params = {
          ...this.params,
          ...this.formData.data,
        };
        this.isLoading = true;
        const { records } = await getTableData(params, 'getRelatedMeter');
        this.isLoading = false;
        this.tableData = records.map((i) => ({
          ...i,
          isRelevant: true,
        }));
        this.tableDataInit = JSON.parse(JSON.stringify(this.tableData));
      },
      refreshTable(rows) {
        this.tableData = [...this.tableDataInit, ...rows];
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
      async handleDeleteRow(rows = []) {
        const isRelevantIds = [];
        const notRelevantIds = [];
        rows.forEach((item) => {
          if (item.isRelevant) {
            isRelevantIds.push(item.id);
          } else {
            notRelevantIds.push(item.id);
          }
        });
        this.tableData = this.tableData.filter((i) => {
          return !notRelevantIds.includes(i.id);
        });

        if (isRelevantIds.length) {
          await delRelateItem({ ids: isRelevantIds }, 'delRelatedMeter');
          this.tableData = this.tableData.filter((i) => {
            return !isRelevantIds.includes(i.id);
          });
          this.tableDataInit = this.tableDataInit.filter((i) => {
            return !isRelevantIds.includes(i.id);
          });
        }
      },

      async handleExport() {
        const params = {
          ...this.params,
          ...this.formData.data,
        };
        await this.exportFile({ ...params, typeName: 'share-rule-export-related-meter' });
      },

      async handleClick(evName) {
        switch (evName) {
          case 'save':
            let verify = true;
            this.tableData.forEach((i) => {
              if (!i?.shareRulePriceId?.toString()) verify = false;
            });
            if (!verify) {
              return this.$message.error('仪表单价不能为空');
            }
            const meterMap = {};
            this.tableData.forEach((i) => {
              meterMap[i.meterId] = i?.shareRulePriceId?.toString();
            });
            const params = {
              shareRuleId: this.updateRow.shareRuleId,
              meterMap,
            };
            await saveAddRelation(params, 'addRelatedMeter');
            this.$emit('input', false);
            break;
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
        color: $--color-text-primary;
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
