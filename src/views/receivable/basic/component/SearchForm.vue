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
              label: '计费对象',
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
                filterable: true,
                remote: true,
                loading: false,
                'remote-method': (name) => this.getSpaceList(name),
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
      async init() {
        // this.getSpaceList(useProject().projectId);
        // this.getCustomerList(useProject().projectId);
      },
      async handleEvent(ev, val) {
        switch (ev) {
          case 'projectId':
            this.formData.data.chargeObjectId = '';
            this.formData.data.chargeObjectType = '';
            this.formData.data.customerId = '';
            this.formData.data.customerType = '';
            this.listTypeInfo.spaceList = [];
            this.listTypeInfo.customerList = [];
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
        this.$emit('update:searchFormData', this.$refs.search.formData.data);
      },

      async getSpaceList(name) {
        if (name !== '') {
          this.listTypeInfo.spaceList = await this.getSelectData({
            apiName: 'spaceList',
            params: { projectId: this.$refs.search.formData.data.projectId, isOnlyHouse: true, name },
            keepRest: true,
            alias: { label: 'fullName', value: 'id' },
          });
        } else {
          this.listTypeInfo.spaceList = [];
        }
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
