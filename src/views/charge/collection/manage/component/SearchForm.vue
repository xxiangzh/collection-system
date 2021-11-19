<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
    @init="init"
  />
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          buildingsList: [],
          feeList: [],
          collectionStatusList: [],
        },
        formData: {
          ref: null,
          data: {
            buildingId: null,
            customerName: '',
            roomNo: '',
            collectionStatus: '',
            objectName: '',
          },
          fieldList: [
            {
              label: '楼栋单元',
              value: 'buildingId',
              type: 'select',
              list: 'buildingsList',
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
              label: '房间号',
              value: 'roomNo',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              label: '客户名称',
              value: 'customerName',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              label: '收费项',
              value: 'objectName',
              type: 'select',
              list: 'feeList',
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
              label: '托收状态',
              value: 'collectionStatus',
              type: 'select',
              list: 'collectionStatusList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                filterable: true,
              },
            },
          ],
        },
      };
    },
    async created() {
      this.listTypeInfo.collectionStatusList = [];
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        this.getList();
      },
      async handleEvent(ev) {
        switch (ev) {
          case 'projectId':
            this.getList();
            break;
          default:
            break;
        }
      },
      async getList() {
        this.listTypeInfo.buildingsList = await this.getSelectData({
          apiName: 'buildingsList',
          params: { projectId: useProject().projectId },
        });
        this.listTypeInfo.feeList = await this.getSelectData({ apiName: 'feeList', params: { id: useProject().projectId } });
      },
    },
  };
</script>
