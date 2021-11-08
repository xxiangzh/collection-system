<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @init="init"
    @handleEvent="handleEvent"
  />
</template>

<script>
  import { mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { useProject } from '@/hooks/event/useProject';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          buildingsList: [],
          sourceList: [],
        },
        formData: {
          ref: null,
          data: {
            buildingId: '',
            roomNo: '',
            customerName: '',
            sourceType: '',
            ownerName: '',
          },
          fieldList: [
            {
              label: '客户名称',
              value: 'customerName',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
                placeholder: '请输入客户名称或手机号',
              },
            },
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
              label: '应收来源',
              value: 'sourceType',
              type: 'select',
              hidden: true,
              list: 'sourceList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            {
              label: '业主名称',
              value: 'ownerName',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
              },
            },
          ],
        },
      };
    },

    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        this.listTypeInfo.sourceList = await useDictionary('DUESRC');
        this.getBuildingsList();
      },
      async handleEvent(ev) {
        switch (ev) {
          case 'projectId':
            this.getBuildingsList();
            break;
          default:
            break;
        }
      },
      async getBuildingsList() {
        this.listTypeInfo.buildingsList = await this.getSelectData({
          apiName: 'buildingsList',
          params: { projectId: useProject().projectId },
        });
      },
    },
  };
</script>
