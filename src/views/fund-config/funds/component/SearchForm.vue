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
  import { OR_NUM } from '@/enums/commonEnum';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          manufacturerList: [],
          enableList: OR_NUM,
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
