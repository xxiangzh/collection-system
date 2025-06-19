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
          reconChannelsList: [],
          enableList: OR_NUM,
        },
        formData: {
          ref: null,
          data: {
            reconChannels: [],
          },
          rules: {},
          fieldList: [
            {
              label: '对账渠道',
              value: 'reconChannels',
              type: 'select',
              list: 'reconChannelsList',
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
              label: '对账名称',
              value: 'reconName',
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
        this.listTypeInfo.reconChannelsList = await this.getSelectData({
          apiName: 'reconChannelsList',
          alias: { label: 'text', value: 'code' },
        });
      },
    },
  };
</script>
