<template>
  <div>
    <search-template
      :out-field-list="fieldList"
      @init="searchInit"
      @updateFormData="updateFormData"
      @showMoreBtn="showMoreBtn"
    ></search-template>
    <div class="table-content">
      <page-operation @behavior="handleTable('create')" />
      <vxe-table-template
        :table-data="tableData"
        :page-data="pageData"
        :total="total"
        :is-loading="isLoading"
        :pad="15"
        :tableColumns="tableColumns"
        @pageChange="pageChange"
        @selectionChange="selectionChange"
      >
      </vxe-table-template>
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData" @updateTable="getTableData()"></dialog-form>
  </div>
</template>

<script>
  import DialogForm from './component/DialogForm.vue';
  import pageOperation from './component/Operation.vue';
  import VxeTableTemplate from '@/components/VxeTableTemplate/index.vue';
  import SearchTemplate from '@/components/SearchTemplate/index.vue';
  import tableApi from '@/api/tables.js';
  import { useProject } from '@/hooks/event/useProject';
  import columnsObj from './constant/columns2.jsx';

  export default {
    name: 'receivableDate',
    components: {
      DialogForm,
      pageOperation,
      VxeTableTemplate,
      SearchTemplate,
    },
    data() {
      return {
        dialogShow: false,
        uData: null,
        fieldList: [
          // {
          //   label: '所在城市2',
          //   value: 'cityCode2',
          //   type: 'select',
          //   list: 'cityList',
          //   className: 'belong-more is-hidden',
          //   defaultProps: {
          //     label: 'label',
          //     value: 'value',
          //   },
          //   event: 'cityChange2',
          //   el: {
          //     filterable: true,
          //     clearable: true,
          //     placeholder: '请选择所在城市2',
          //   },
          // },
        ],
        formData: {
          cityCode: '',
          projectId: '',
        },
        tableColumns: columnsObj.COLUMNS,
        tableData: [],
        pageData: {
          pageNo: 1,
          pageSize: 100,
        },
        total: 0,
        isLoading: false,
        maxHeight: 0,
      };
    },
    mounted() {
      columnsObj.sendThis(this);
    },
    methods: {
      /**
       * @create 新增
       * @edit 修改
       * @delete 删除
       */
      searchInit(projectId) {
        this.formData.projectId = projectId;
        this.getTableData();
      },
      async getTableData(pageNo) {
        this.pageData.pageNo = pageNo ? pageNo : 1;
        const obj = { ...this.formData, ...this.pageData };
        // const list = [];
        // for (let i = 2; i < 100; i++) {
        //   list.push(i);
        // }
        // this.tableData = list.map((item) => ({
        //   generateDate: '15',
        //   generateMonth: 3,
        //   id: `${item}`,
        //   meterGenerateDate: '22',
        //   paymentNoticeDate: '28',
        //   period: 'MONTH',
        //   periodText: '按季度',
        //   projectId: '73',
        //   projectName: '保利城花园',
        // }));
        // return;
        try {
          this.isLoading = true;
          const res = await tableApi.pageList(obj, 'config-receivable-date');
          this.tableData = [...res.data.records] || [];
          useProject('set', this.formData.projectId);
        } finally {
          this.isLoading = false;
        }
      },
      handleTable(action, row) {
        switch (action) {
          case 'create':
            this.uData = null;
            this.dialogShow = true;
            break;
          case 'edit':
            this.uData = { ...row, isEdit: true };
            this.dialogShow = true;
            break;
          default:
            break;
        }
      },
      updateFormData(type, msg) {
        this.formData.cityCode = msg.cityCode;
        this.formData.projectId = msg.projectId;
        type === 'search' && this.getTableData();
        type === 'reset' && this.resetQuery();
      },
      resetQuery() {
        this.pageData.pageNo = 1;
        this.pageData.pageSize = 100;
        this.formData.projectId = Number(sessionStorage.getItem('projectId'));
        this.getTableData();
      },
      pageChange(msg) {
        this.pageData = { ...msg };
        this.getTableData(msg.pageNo);
      },
      // 多选
      /* eslint-disable-next-line */
      selectionChange(arr) {
        // console.log(arr);
      },
      /* 显示更多查询按钮 */
      showMoreBtn(msg) {
        const list = this.fieldList.filter((item) => item.className && item.className.includes('belong-more'));
        list.length > 0 &&
          list.forEach((item) => {
            item.className = msg ? item.className.replace('is-hidden', '') : `${item.className} is-hidden`;
          });
      },
    },
  };
</script>
