<template>
  <div>
    <search-form-prefix
      ref="searchForm"
      :field-list="formData.fieldList"
      :list-type-info="listTypeInfo"
      :data="formData.data"
      :noInitParams="noInitParams"
      @handleEvent="handleEvent"
      @init="init"
    />
    <!-- :initSearch="false" -->
    <div class="table-content">
      <el-tabs type="card" v-model="curTab" class="tabs-card mb-15" @tab-click="tabClick">
        <el-tab-pane name="2">
          <span slot="label"
            >待分摊<span class="badge ml-5">{{ tableRestData.shareStayTotal || 0 }}</span></span
          >
        </el-tab-pane>
        <el-tab-pane name="1">
          <span slot="label">已分摊</span>
        </el-tab-pane>
      </el-tabs>
      <page-operation @behavior="handleTable" />
      <page-table :current-tab="curTab" @action="handleTable" @select="selectRow" />
    </div>
    <dialog-share-obj v-if="shareNumVisible" v-model="shareNumVisible" :update-row="rowData"></dialog-share-obj>
    <dialog-share-account v-if="shareAccountVisible" v-model="shareAccountVisible" :update-row="rowData"></dialog-share-account>
  </div>
</template>

<script>
  import { mapState, mapActions } from 'vuex';
  import { MessageBox, Message, Loading } from 'element-ui';
  import { useProject } from '@/hooks/event/useProject';
  import { useSearch } from '@/hooks/event/useSearch';
  import { QUERY_DATA } from '@/store/Enums';
  import { SET_QUERY } from '@/store/mutation-types/common';
  import { FIELD_LIST } from './constant/searchFields';
  import { getDefaultDate, handleCalculate } from './service/interactors';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import DialogShareObj from './component/DialogShareObj.vue';
  import DialogShareAccount from './component/DialogShareAccount.vue';
  import Api from './service/api';

  export default {
    name: 'ShareDetail',
    components: {
      pageTable,
      // SearchForm,
      pageOperation,
      DialogShareObj,
      DialogShareAccount,
    },
    data() {
      return {
        confirmVisible: false,
        shareNumVisible: false,
        shareAccountVisible: false,
        rowData: {},
        shareMonthIdList: [],
        selectedRows: [],
        curTab: '2',
        /* ------------search data--------------------- */
        // #region
        listTypeInfo: {
          shareRuleList: [], // 分摊方案list
        },
        curProjectName: '', // 当前物业项目
        formData: {
          ref: null,
          data: {
            shareRuleId: '',
            receivableMonth: '', // 分摊月份
            state: '', // 分摊状态
          },
          rules: {},
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
          fieldList: FIELD_LIST,
        },
        noInitParams: {},
        // #endregion
      };
    },
    created() {
      this.params = { ...QUERY_DATA, state: this.curTab };
      this.formData.data.receivableMonth = getDefaultDate();
    },
    computed: {
      ...mapState('common', ['keywords']),
      ...mapState('table', ['tableRestData']),
      params: {
        get() {
          return this.$store.state.common.tableQuery;
        },
        set(value) {
          this.$store.commit(`common/${SET_QUERY}`, value);
        },
      },
    },
    watch: {
      curTab: {
        handler(val) {
          this.formData.data.state = val;
          this.noInitParams = { state: val };
        },
        immediate: true,
      },
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('table', ['getTableData']),
      ...mapActions('deletes', ['deleteData']),
      /**
       * @reveive 生成应收
       * @share 分摊计算
       */
      handleTable(action, rowData) {
        switch (action) {
          case 'computed':
            this.handleComputed();
            break;
          case 'object':
            this.shareNumVisible = true;
            this.rowData = rowData;
            break;
          case 'createdReceivable':
            this.shareNumVisible = true;
            this.rowData = {
              ...rowData,
              pageType: 'createdReceivable',
            };
            break;
          case 'batchCreatedReceivable':
            this.handleBatchCreatedReceivable();
            break;
          case 'account':
            this.rowData = { ...rowData };
            this.shareAccountVisible = true;
            break;
          case 'delete':
            this.deleteData({ data: { shareMonthId: rowData.shareMonthId } });
            break;
          default:
            break;
        }
      },

      async handleBatchCreatedReceivable() {
        if (this.selectedRows.length === 0) {
          return Message.warning('请选择要生成应收的分摊明细');
        }
        const currentMonth = getDefaultDate();
        if (this.selectedRows.some((item) => item.receivableMonth !== currentMonth)) {
          return Message.warning('只能生成当月的应收');
        }
        const shareRuleIds = this.selectedRows.map((item) => item.shareRuleId);
        const loading = Loading.service({
          lock: true,
          text: '处理中，请稍等',
          background: 'rgba(0, 0, 0, 0)',
          fullscreen: true,
        });
        try {
          await Api.baseApi(
            {
              projectId: useProject().projectId,
              shareRuleIds,
              receivableMonth: `${this.selectedRows[0].receivableMonth}-01`,
            },
            'createdReceivable',
            {
              timeout: 20 * 60 * 1000,
            }
          );
          this.$message.success('生成应收成功');
          this.$store.dispatch('table/getTableData');
          loading.close();
        } catch (error) {
          loading.close();
        }
      },

      selectRow(rows) {
        this.shareMonthIdList = rows.map((item) => item.shareMonthId);
        this.selectedRows = rows;
      },

      handleComputed() {
        if (this.shareMonthIdList.length === 0) {
          Message.warning('请选择要计算的分摊明细');
          return;
        }
        MessageBox.confirm(`确定要手动执行分摊方案么？`, '分摊确认', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          customClass: 'danger-msg',
        }).then(() => {
          handleCalculate({ shareMonthIdList: this.shareMonthIdList });
        });
      },

      /* ---------------------- searchForm 组件方法 ---------------------*/
      // #region
      async getSelect() {
        // 物业项目
        const { projectId } = await useProject();
        // 分摊方案
        this.listTypeInfo.shareRuleList = await this.getSelectData({
          apiName: 'getShareRuleList',
          params: { projectId },
        });
      },

      async handleEvent(ev, val) {
        if (ev === 'projectId') {
          this.listTypeInfo.shareRuleList = await this.getSelectData({
            apiName: 'getShareRuleList',
            params: { projectId: val },
          });
        }
      },

      tabClick() {
        this.params.state = this.curTab;
        useSearch({ ...this.$refs.searchForm.formData.data, state: this.curTab });
      },

      init() {
        this.getSelect();
      },
      // #endregion
    },
  };
</script>
