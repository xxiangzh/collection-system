<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
    @init="init"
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
            buildingId: '',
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
          ],
        },
      };
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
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
          alias: { label: ['name', 'unitName'], value: 'id' },
        });
        this.$refs.search.formData.data.buildingId = '';
      },
    },
  };
</script>
