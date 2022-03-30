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
            chargeObjectName: '',
            // chargeObjectType: '',
            renterName: '',
            // customerType: '',
          },
          fieldList: [
            // {
            //   label: '收费对象',
            //   value: 'chargeObjectName',
            //   type: 'select',
            //   list: 'spaceList',
            //   event: 'chargeObjectName',
            //   defaultProps: {
            //     label: 'label',
            //     value: 'value',
            //   },
            //   el: {
            //     clearable: true,
            //     filterable: true,
            //     remote: true,
            //     loading: false,
            //     'remote-method': (name) => this.getSpaceList(name),
            //   },
            // },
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
        // this.getSpaceList(useProject().projectId);
        // this.getCustomerList(useProject().projectId);
      },
      async handleEvent(ev, val) {
        switch (ev) {
          case 'projectId':
            this.getSpaceList(val);
            break;
          case 'chargeObjectName':
            // const data = this.listTypeInfo.spaceList[val];
            // this.$refs.search.formData.data.chargeObjectType = data?.type;
            break;
          case 'renterName':
            // this.$refs.search.formData.data.customerType = this.listTypeInfo.customerList[val]?.type;
            break;
          default:
            break;
        }
      },

      async getSpaceList(name) {
        if (name !== '') {
          this.listTypeInfo.spaceList = await this.getSelectData({
            apiName: 'spaceList',
            params: { projectId: useProject().projectId, name, isOnlyHouse: false },
            keepRest: true,
            alias: { label: 'fullName', value: 'fullName' },
          });
        } else {
          this.listTypeInfo.spaceList = [];
        }
        this.$refs.search.formData.data.chargeObjectName = '';
        // this.$refs.search.formData.data.chargeObjectType = '';
      },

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
        // this.$refs.search.formData.data.customerType = '';
      },
    },
  };
</script>
