<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
    ref="search"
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
          spaceList: [],
          customerList: [],
        },
        formData: {
          ref: null,
          data: {
            customerName: '',
            chargeObjectId: '',
            chargeObjectType: '',
            customerId: '',
            customerType: '',
          },
          fieldList: [
            {
              label: '收费对象',
              value: 'chargeObjectId',
              type: 'select',
              list: 'spaceList',
              event: 'chargeObjectId',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            {
              label: '客户名称',
              value: 'customerId',
              type: 'select',
              list: 'customerList',
              event: 'customerId',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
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
        this.getSpaceList(useProject().projectId);
        this.getCustomerList(useProject().projectId);
      },
      async handleEvent(ev, val) {
        switch (ev) {
          case 'projectId':
            this.getSpaceList(val);
            this.getCustomerList(val);
            break;
          case 'chargeObjectId':
            const data = this.listTypeInfo.spaceList[val];
            this.$refs.search.formData.data.chargeObjectType = data?.type;
            break;
          case 'customerId':
            this.$refs.search.formData.data.customerType = this.listTypeInfo.customerList[val]?.type;
            break;
          default:
            break;
        }
      },

      async getSpaceList(val) {
        this.listTypeInfo.spaceList = await this.getSelectData({
          apiName: 'spaceList',
          params: { projectId: val, isOnlyHouse: false },
          keepRest: true,
          alias: { label: 'fullName', value: 'id' },
        });
        this.$refs.search.formData.data.chargeObjectId = '';
        this.$refs.search.formData.data.chargeObjectType = '';
      },

      async getCustomerList(val) {
        this.listTypeInfo.customerList = await this.getSelectData({
          apiName: 'customerList',
          params: { projectId: val },
          keepRest: true,
          alias: { label: 'name', value: 'id' },
        });
        this.$refs.search.formData.data.customerId = '';
        this.$refs.search.formData.data.customerType = '';
      },
    },
  };
</script>
