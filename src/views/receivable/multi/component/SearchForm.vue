<template>
  <search-form-prefix :field-list="formData.fieldList" :list-type-info="listTypeInfo" :data="formData.data" ref="search" />
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          customerList: [],
        },
        formData: {
          ref: null,
          data: {
            renterName: '',
          },
          fieldList: [
            {
              label: '客户名称',
              value: 'renterName',
              type: 'select',
              list: 'customerList',
              event: 'renterName',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                filterable: true,
                remote: true,
                loading: false,
                'remote-method': (name) => this.getCustomerList(name),
              },
            },
            {
              label: '合同编号',
              value: 'contractNo',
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
      async getCustomerList(name) {
        if (name !== '') {
          this.listTypeInfo.customerList = await this.getSelectData({
            apiName: 'customerList',
            params: { projectId: useProject().projectId, name },
            keepRest: true,
            alias: { label: 'name', value: 'name' },
          });
        } else {
          this.listTypeInfo.customerList = [];
        }
        this.$refs.search.formData.data.renterName = '';
      },
    },
  };
</script>
