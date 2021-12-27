<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @init="init"
    @handleEvent="handleEvent"
    ref="search"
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
        },
        formData: {
          ref: null,
          data: {
            customerName: '',
            roomNo: '',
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
              },
              hidden: true,
            },
            {
              label: '房间号',
              value: 'roomNo',
              type: 'input',
              el: {
                clearable: true,
              },
              hidden: true,
            },
            {
              label: '客户名称',
              value: 'customerName',
              type: 'input',
              el: {
                clearable: true,
              },
              hidden: true,
            },
          ],
        },
      };
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        this.getBuildingsList(useProject().projectId);
      },
      async handleEvent(ev, val) {
        switch (ev) {
          case 'projectId':
            this.getBuildingsList(val);
            break;
          default:
            break;
        }
      },
      async getBuildingsList(val) {
        this.listTypeInfo.buildingsList = await this.getSelectData({
          apiName: 'buildingsList',
          params: { projectId: val },
          alias: { label: ['name', 'unitName'], value: 'id' },
        });
        this.$refs.search.formData.data.buildingId = '';
      },
    },
  };
</script>
