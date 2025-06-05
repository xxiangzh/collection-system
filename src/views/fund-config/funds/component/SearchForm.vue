<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    :initProjectId="true"
    :projectMultiKey="'projectIds'"
  >
  </search-form-prefix>
</template>

<script>
  import { mapActions } from 'vuex';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          manufacturerList: [],
          enableList: {
            1: {
              label: '启用',
              value: 1,
            },
            0: {
              label: '禁用',
              value: 0,
            },
          },
        },
        formData: {
          ref: null,
          data: {
            interfaceManufacturerCodes: [],
          },
          rules: {},
          fieldList: [
            {
              label: '接口厂商',
              value: 'interfaceManufacturerCodes',
              type: 'select',
              list: 'manufacturerList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                filterable: true,
                multiple: true,
                'collapse-tags': true,
              },
            },
            {
              label: '接口名称',
              value: 'interfaceName',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              label: '状态',
              value: 'state',
              type: 'select',
              list: 'enableList',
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
    created() {
      this.init();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        this.listTypeInfo.manufacturerList = await this.getSelectData({
          apiName: 'manufacturerList',
          alias: { label: 'text', value: 'code' },
        });
      },
    },
  };
</script>
