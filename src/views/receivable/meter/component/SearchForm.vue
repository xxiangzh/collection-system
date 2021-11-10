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
  import { mapState, mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          buildingsList: [],
          feeList: [],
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
            {
              label: '收费项',
              value: 'buildingId',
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
              label: '应收月份',
              value: 'buildingId',
              type: 'date',
              el: {
                clearable: true,
                type: 'month',
              },
            },
          ],
        },
      };
    },
    computed: {
      ...mapState({
        meterState: (state) => {
          this.formData.data.meterState = state.receivableMeter.meterState;
          return state.receivableMeter.meterState;
        },
      }),
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        this.getBuildingsList();
        this.listTypeInfo.feeList = await this.getSelectData({
          apiName: 'feeList',
          params: { id: useProject().projectId },
        });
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
