<template>
  <div>
    <search-form-prefix :field-list="formData.fieldList" :list-type-info="listTypeInfo" :data="formData.data" />
    <div class="table-content">
      <page-operation />
      <page-table @action="handleTable" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
    <dialog-batch v-if="dialogBatchShow" v-model="dialogBatchShow" :listTypeInfo="listTypeInfo"></dialog-batch>
  </div>
</template>

<script>
  // js
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { FIELD_LIST } from './constant/searchFields';

  // 组件
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogBatch from './component/DialogBatch.vue';

  export default {
    components: {
      pageTable,
      DialogForm,
      DialogBatch,
      pageOperation,
    },
    data() {
      return {
        dialogShow: false,
        dialogBatchShow: false,
        uData: null,

        // ----------------------searchForm-data-------------------------------
        fieldAllList: FIELD_LIST,
        listTypeInfo: {
          penalStatusList: [
            {
              value: 0,
              label: '未缴清',
            },
            {
              value: 1,
              label: '已缴清',
            },
          ], // 状态
          feeList: [], // 收费项
          projectList: [],
        },
        formData: {
          ref: null,
          data: {},
          rules: {},
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
          fieldList: FIELD_LIST,
        },
      };
    },
    mounted() {
      this.getSelect();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      /**
       * @batch-reduction 批量减免
       * @reduction 减免
       */
      handleTable(action, row) {
        switch (action) {
          case 'reduction':
            this.uData = row;
            this.dialogShow = true;
            break;
          case 'batch-reduction':
            this.dialogBatchShow = true;
            break;
          default:
            break;
        }
      },

      // ------------------searchForm-methods--------------

      // 获取下拉框数据
      async getSelect() {
        this.listTypeInfo.feeList = await this.getSelectData({
          apiName: 'normalProductList',
          params: { projectId: useProject().projectId },
        });
      },
    },
  };
</script>
