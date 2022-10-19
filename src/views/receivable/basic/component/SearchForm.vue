<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
    @handleResult="handleResult"
    @init="handleResult"
    ref="search"
  />
</template>

<script>
  import { mapActions } from 'vuex';
  import { fetch } from '../service/interactors';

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
            chargeObjectName: '',
            customerId: '',
            customerType: '',
            customerName: '',
          },
          fieldList: [
            {
              label: '计费对象',
              value: 'chargeObjectName',
              type: 'input',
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
                filterable: true,
                remote: true,
                loading: false,
                'remote-method': (name) => this.getCustomerList(name),
              },
            },
          ],
        },
      };
    },
    mounted() {
      this.$emit('update:searchFormData', this.$refs.search.formData.data);
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async handleResult() {
        const isBeforehandRec = await fetch({ projectId: this.$refs.search.formData.data.projectId }, 'isCurrentMonthClosed');
        this.$emit('update:isBeforehandRec', isBeforehandRec);
      },
      async handleEvent(ev, val) {
        switch (ev) {
          case 'projectId':
            this.formData.data.customerId = '';
            this.formData.data.customerType = '';
            this.formData.data.customerName = '';
            this.listTypeInfo.customerList = [];
            break;
          case 'customerId':
            this.$refs.search.formData.data.customerType = this.listTypeInfo.customerList[val]?.type;
            this.$refs.search.formData.data.customerName = this.listTypeInfo.customerList[val]?.name;
            break;
          default:
            break;
        }
        this.$emit('update:searchFormData', this.$refs.search.formData.data);
      },

      async getCustomerList(name) {
        if (name !== '') {
          this.listTypeInfo.customerList = await this.getSelectData({
            apiName: 'customerList',
            params: { projectId: this.$refs.search.formData.data.projectId, name },
            keepRest: true,
            alias: { label: 'name', value: 'id' },
          });
        } else {
          this.listTypeInfo.customerList = [];
        }
      },
    },
  };
</script>
