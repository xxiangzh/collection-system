<template>
  <el-dialog
    title="请选择客户"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="720px"
    @close="handleClick('cancel')"
    top="10vh"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      :btnList="formData.btnList"
      @handleEvent="handleEvent"
      @handleClick="handleClick"
      inline
      label-width="70px"
    />
    <VxeTableTemplate
      :table-data="tableData"
      :tableColumns="columns"
      :is-loading="isLoading"
      :pageData="params"
      :total="total"
      pageLayout="total, prev, pager, next, jumper"
      :pad="15"
      :maxHeight="528"
      :isShowPager="true"
      row-key="id"
      @pageChange="pageChange"
      :rowConfig="{ keyField: 'uniqueId' }"
      :radioConfig="{ reserve: true }"
      @radioChange="
        ({ newValue }) => {
          if (newValue) {
            selection = newValue;
          }
        }
      "
    />
    <template v-slot:footer>
      <el-button type="primary" @click="handleClick('confirm')">确定</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </template>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProjectList } from '@/hooks/event/useProject';
  import { CUSTOMER_SELECT_COLUMNS } from '../constant/columns';
  import api from '../constant/api';

  export default {
    name: 'DialogCustomerSelect',
    props: {},
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          cityList: {},
          projectList: [],
        },
        formData: {
          ref: null,
          data: {
            cityCode: '',
            projectId: '',
          },
          rules: {},
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
          fieldList: [
            {
              label: '所在城市',
              value: 'cityCode',
              type: 'select',
              event: 'cityList',
              list: 'cityList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            {
              label: '物业项目',
              value: 'projectId',
              type: 'select',
              list: 'projectList',
              event: 'projectId',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                filterable: true,
              },
            },
            {
              label: '关键字',
              value: 'name',
              type: 'input',
              el: {
                clearable: true,
                placeholder: '请输入业主信息',
              },
            },
            {
              type: 'button',
              className: 'form-item--btns',
            },
          ],
        },
        isLoading: true,
        tableData: [],
        total: 0,
        columns: CUSTOMER_SELECT_COLUMNS,
        params: { pageNo: 1, pageSize: 10 },
        selection: null,
      };
    },
    async created() {
      await this.init();
      this.getTableList();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        // 城市列表
        const cityList = await this.getSelectData({
          apiName: 'listCitiesByCurrentEmployee',
          alias: { label: 'text', value: 'code' },
        });
        this.listTypeInfo.cityList = cityList;
        this.handleEvent('cityList');
      },
      async getTableList() {
        this.isLoading = true;
        const {
          data: { records, total },
        } = await api.baseApi({ ...this.formData.data, ...this.params }, 'customerList');
        this.isLoading = false;
        this.tableData = records.map((i) => ({
          ...i,
          uniqueId: `${i.id}${i.projectId}${i.customerId}${i.sourceId}`,
        }));
        this.total = total;
        this.selection = null;
      },
      pageChange(pageData) {
        this.params = pageData;
        this.getTableList();
      },
      async handleEvent(ev) {
        switch (ev) {
          case 'cityList':
            const { projectList } = await useProjectList(this.formData.data);
            this.listTypeInfo.projectList = projectList;
            this.formData.data.projectId = '';
            break;
          default:
            break;
        }
      },
      handleClick(evName) {
        switch (evName) {
          case 'search':
            this.getTableList();
            break;
          case 'confirm':
            if (!this.selection) return this.$message.warning('请选择客户');
            this.$emit('select', this.selection);
            this.$emit('input', false);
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
