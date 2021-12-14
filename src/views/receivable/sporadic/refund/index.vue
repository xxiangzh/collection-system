<template>
  <div>
    <search-form-prefix
      :field-list="formData.fieldList"
      :list-type-info="listTypeInfo"
      :data="formData.data"
      labelWidth="110px"
    />
    <div class="table-content">
      <page-operation @action="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-refund v-if="dialogShow" v-model="dialogShow" :update-row="rowData"></dialog-refund>
  </div>
</template>

<script>
  // js
  import { mapActions } from 'vuex';
  // import { useDictionary } from '@/hooks/data/useDictsData.js';
  // import { useProjectList } from '@/hooks/event/useProject';
  // import { useSearch } from '@/hooks/event/useSearch';
  import { FIELD_LIST } from './constant/searchFields';

  // 组件
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import DialogRefund from './component/DialogRefund.vue';

  export default {
    components: {
      pageTable,
      DialogRefund,
      pageOperation,
    },
    data() {
      return {
        dialogShow: false,
        rowData: null,

        // ----------------------searchForm-data-------------------------------
        // fieldAllList: FIELD_LIST,
        listTypeInfo: {
          // deductionList: DEDUCTION_LIST, // 违约类型
          companyList: [], // 公司名称
          cityList: [],
          projectManageList: [], // 项管中心
          buildingsList: [], // 楼栋单元
          feeList: [], // 收费类别
          projectList: [],
        },
        formData: {
          ref: null,
          data: {
            buildingId: '',
            roomNo: '',
            receivableId: '',
            productId: '',
            isDeduction: '',
            customerName: '',
            projectId: '',
          },
          rules: {},
          fieldList: FIELD_LIST,
        },
      };
    },
    created() {
      this.getSelect();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      /**
       * @new 新增
       * @refund 退款
       * @reduction 调账
       * @reduction 红冲
       * @reduction 开票
       */
      handleTable(action, row) {
        switch (action) {
          case 'refund':
            this.rowData = { ...row, type: 'refund' };
            this.dialogShow = true;
            break;
          case 'red':
            this.rowData = { ...row, type: 'red' };
            this.dialogShow = true;
            break;
          default:
            break;
        }
      },

      // ------------------searchForm-methods--------------

      // 获取下拉框数据
      async getSelect() {
        // this.listTypeInfo.cityList = await this.getSelectData({ apiName: 'cityList' });
        // this.listTypeInfo.projectManageList = await this.getSelectData({ apiName: 'projectManageList' });
        // this.listTypeInfo.buildingsList = await this.getSelectData({
        //   apiName: 'buildingsList',
        //   params: { projectId: this.formData.data.projectId },
        // });
        // this.listTypeInfo.feeList = await this.getSelectData({ apiName: 'feeList', params: { id: projectId } });
        // // TODO: 关联对象数据字段只要规划房间/专有产权车位数据
        // const chargeObjectList = await useDictionary('SPTPE');
        // this.listTypeInfo.linkObjectList = {
        //   PLANHOUSE: chargeObjectList.PLANHOUSE,
        //   EXCLUSIVELOT: chargeObjectList.EXCLUSIVELOT,
        // };
      },
    },
  };
</script>
