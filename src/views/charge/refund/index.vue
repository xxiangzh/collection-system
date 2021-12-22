<template>
  <div>
    <search-form-prefix
      :field-list="formData.fieldList"
      :list-type-info="listTypeInfo"
      :data="formData.data"
      labelWidth="100px"
    />
    <div class="table-content">
      <page-table @action="handleClick" />
    </div>
    <dialog-check v-if="dialogCheckData.show" v-model="dialogCheckData.show" :dialogData="dialogCheckData" />
    <no-edit-table v-if="dialogLogData.show" v-model="dialogLogData.show" :dialogData="dialogLogData"></no-edit-table>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { FIELD_LIST } from './constant/searchFields';

  import pageTable from './component/Table.vue';
  import DialogCheck from './component/DialogCheck.vue';

  export default {
    name: 'shareRule',

    components: {
      pageTable,
      DialogCheck,
    },

    data() {
      return {
        listTypeInfo: {
          shareValueList: [], // 分摊值计入
          shareTypeList: [], // 分摊方式
          shareWayList: [], // 分摊基数类型
        },
        formData: {
          ref: null,
          data: {
            projectId: '', // 物业项目
            shareRuleType: '', // 分摊方式
            shareRuleWay: '', // 分摊基数类型
            shareRuleNameOrCode: '', // 分摊方案
            productId: '', // 分摊值计入
          },
          rules: {},
          fieldList: FIELD_LIST,
        },
        dialogCheckData: {
          show: false,
          title: '',
          data: [],
        },
        dialogLogData: {
          show: false,
          data: {},
        },
      };
    },

    mounted() {
      this.getSelect();
    },

    methods: {
      ...mapActions('deletes', ['deleteData']),
      ...mapActions('selects', ['getSelectData']),

      /**
       * @examine 审核
       * @logs 日志
       */
      handleClick(action, value) {
        switch (action) {
          case 'log':
            this.dialogLogData = {
              show: true,
              params: {
                serialNo: value.no,
              },
              showPagination: false,
              typeName: 'charge-logs',
            };
            break;
          case 'examine':
            this.dialogCheckData = {
              ...this.dialogCheckData,
              ...value,
              show: true,
              title: '退款审核',
            };
            break;
          default:
            break;
        }
      },

      /* ---------------------- searchform 方法 ---------------------*/
      // #region
      async getSelect() {
        // 物业项目
        const { projectId } = await useProject();
        this.formData.data.projectId = projectId;
        // 分摊值计入
        this.listTypeInfo.shareValueList = await this.getSelectData({
          apiName: 'getProductList',
          params: { projectId },
          alias: {
            label: 'productName',
            value: 'productId',
          },
        });
        // 分摊方式
        this.listTypeInfo.shareTypeList = await useDictionary('SHTYPE');
        // 分摊基数类型
        this.listTypeInfo.shareWayList = await useDictionary('SHBASE');
      },

      // #endregion
    },
  };
</script>

<style lang="scss" scoped></style>
