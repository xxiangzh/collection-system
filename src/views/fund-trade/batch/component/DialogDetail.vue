<template>
  <div>
    <el-dialog
      title="批次详情"
      @close="handleClick('cancel')"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogShow"
      width="95%"
      top="40px"
      v-loading="loading"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <elm-form
        :ref-obj.sync="searchFormData.ref"
        :data="searchFormData.data"
        :rules="searchFormData.rules"
        :field-list="searchFormData.fieldList"
        :btnList="searchFormData.btnList"
        :list-type-info="listTypeInfo"
        @handleEvent="handleEvent"
        @handleClick="handleClick"
        label-width="initial"
        inline
      >
      </elm-form>
      <div class="sub-descript">
        <svg-icon name="warning"></svg-icon>
        交易金额: <span>{{ statistData.tranAmount || 0 }}</span> ，手续费: <span>{{ statistData.fee || 0 }}</span> ，实际到账金额:
        <span>{{
          Big(statistData.tranAmount || 0)
            .minus(statistData.fee || 0)
            .toNumber()
        }}</span>
      </div>
      <elm-vxe-table
        border
        :columns="columns"
        :data="tableData"
        :total="total"
        :listQuery.sync="params"
        :queryParams="GLOBAL.queryField"
        :highlight-current-row="false"
        :max-height="500"
        @pageChange="getTableData"
        class="mb-15"
      />
    </el-dialog>
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { SEARCH_FIELD_LIST_DETAIL } from '../constant/searchFields';
  import api from '../service/api';
  import { useProjectList } from '@/hooks/event/useProject';

  export default {
    name: 'DialogDetail',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        columns: [
          {
            label: '渠道流水号1',
            prop: 'no1',
            showOverflow: false,
            minWidth: 160,
          },
          {
            label: '渠道流水号2',
            prop: 'no2',
            showOverflow: false,
            minWidth: 160,
          },
          {
            label: '渠道流水号3',
            prop: 'no3',
            showOverflow: false,
            minWidth: 160,
          },
          {
            label: '商户名称',
            prop: 'merchantName',
            showOverflow: false,
            minWidth: 120,
          },
          {
            label: '商户号',
            prop: 'merchantNo',
            showOverflow: false,
            minWidth: 120,
          },
          {
            label: '终端号',
            prop: 'terminalId',
            showOverflow: false,
          },
          {
            label: '交易金额(元)',
            prop: 'tranAmount',
            showOverflow: false,
            minWidth: 110,
          },
          {
            label: '手续费(元)',
            prop: 'fee',
            showOverflow: false,
          },
          {
            label: '备注',
            prop: 'remark',
            showOverflow: false,
            minWidth: 160,
            render: (h, { row }) => {
              return !row.isEdit ? (
                <span>{row.remark}</span>
              ) : (
                <el-select v-model={row.remark} style="width: 100%">
                  {this.listTypeInfo.projectList.map((item) => {
                    const label = `(${item.value})${item.label}`;
                    return <el-option label={label} value={label}></el-option>;
                  })}
                </el-select>
              );
            },
          },
          {
            label: '交易日期',
            prop: 'tranTime',
            showOverflow: false,
            width: 100,
          },
          {
            label: '交易类型',
            prop: 'reconTranTypeText',
            showOverflow: false,
          },
          {
            label: '对账日期',
            prop: 'reconTime',
            showOverflow: false,
            width: 100,
          },

          {
            label: '操作',
            width: 95,
            fixed: 'right',
            render: (h, { row }) => {
              return !row.isEdit ? (
                <div>
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => {
                      row._remark = row.remark;
                      this.$set(row, 'isEdit', true);
                    }}
                    disabled={row.reconTranType !== 'OUT'}
                    v-permission={'DETAIL_EDIT'}
                  >
                    编辑
                  </el-button>
                </div>
              ) : (
                <div>
                  <el-button
                    type="text"
                    size="medium"
                    on-click={async () => {
                      const { id, remark } = row;
                      await api.baseApi({ id, remark }, 'updateRemark');
                      this.$message.success('操作成功');
                      row.isEdit = false;
                    }}
                  >
                    保存
                  </el-button>
                  <el-button
                    type="text"
                    size="medium"
                    on-click={() => {
                      row.remark = row._remark;
                      row.isEdit = false;
                    }}
                  >
                    取消
                  </el-button>
                </div>
              );
            },
          },
        ],
        tableData: [],
        selectedRows: [],
        form: {},
        searchFormData: {
          data: {},
          ref: null,
          rules: {},
          fieldList: SEARCH_FIELD_LIST_DETAIL,
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
        },
        loading: false,
        dialogShow: true,
        listTypeInfo: {
          reconTranTypeList: [
            { label: '退款', value: 'OUT' },
            { label: '收款', value: 'IN' },
          ],
          projectList: [],
        },
        total: 0,
        params: {
          pageNo: 1,
          pageSize: 100,
        },
        statistData: {},
      };
    },
    async created() {
      this.init();
      const { projectList } = await useProjectList();
      this.listTypeInfo.projectList = Object.values(projectList);
    },
    computed: {},
    watch: {},
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        this.searchFormData.data = {
          reconBatchId: this.updateRow.id,
        };
        await this.getTableData();
      },
      async getTableData() {
        const params = {
          ...this.params,
          ...this.searchFormData.data,
        };
        const [{ data }, { data: statistData }] = await Promise.all([
          api.baseApi(params, 'detailPage'),
          api.baseApi(params, 'detailStatsAmount'),
        ]);
        this.tableData = data?.records ?? [];
        this.total = data?.total ?? 0;
        this.statistData = statistData;
      },
      async handleEvent(evName, val) {
        switch (evName) {
          case 'tranTime':
            this.searchFormData.data.tranTimeStart = val ? val[0] : '';
            this.searchFormData.data.tranTimeEnd = val ? val[1] : '';
            break;
          default:
            break;
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            await this.getTableData();
            break;
          case 'reset':
            this.init();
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

<style lang="scss" scoped></style>
