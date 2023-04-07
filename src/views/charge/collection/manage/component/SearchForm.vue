<template>
  <search-form-prefix :field-list="formData.fieldList" :list-type-info="listTypeInfo" :data="formData.data" />
</template>

<script>
  import { mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { customerStatusList } from '@/enums/commonEnum';
  import { useProject } from '@/hooks/event/useProject';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          collectionStatusList: [],
          collectionOrgList: [],
          customerStatusList,
          buildingsList: [],
        },
        formData: {
          ref: null,
          data: {
            chargeObjectName: '',
            customerName: '',
            collectionStatus: '',
            collectionOrg: '',
            collectionMonth: '',
            contractStatus: 'SIGNED',
            buildingIdList: [],
          },
          fieldList: [
            {
              label: '楼栋单元',
              value: 'buildingIdList',
              type: 'select',
              list: 'buildingsList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                filterable: true,
                multiple: true,
                'collapse-tags': true,
              },
            },
            {
              label: '计费对象',
              value: 'chargeObjectName',
              type: 'input',
              el: {
                clearable: true,
                placeholder: '请输入楼栋单元/房间号',
              },
            },
            {
              label: '托收月份',
              value: 'collectionMonth',
              type: 'date',
              hidden: true,
              el: {
                clearable: true,
                type: 'month',
                valueFormat: 'yyyy-MM',
              },
            },
            {
              label: '托收状态',
              value: 'collectionStatus',
              type: 'select',
              list: 'collectionStatusList',
              hidden: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                filterable: true,
              },
            },
            {
              label: '客户名称',
              value: 'customerName',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
              },
            },
            {
              label: '客户状态',
              value: 'customerStatus',
              type: 'select',
              list: 'customerStatusList',
              hidden: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            // {
            //   label: '托收机构',
            //   value: 'collectionOrg',
            //   type: 'select',
            //   list: 'collectionOrgList',
            //   defaultProps: {
            //     label: 'label',
            //     value: 'value',
            //   },
            //   el: {
            //     clearable: true,
            //     filterable: true,
            //   },
            // },
          ],
        },
      };
    },
    async created() {
      this.init();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        const [collectionStatusList, buildingsList] = await Promise.all([
          useDictionary('CLLTST'),
          this.getSelectData({
            apiName: 'buildingsList',
            params: { projectId: useProject().projectId },
          }),
        ]);
        // this.listTypeInfo.collectionOrgList = await useDictionary('COLORG');
        this.listTypeInfo = { ...this.listTypeInfo, collectionStatusList, buildingsList };
      },
    },
  };
</script>
