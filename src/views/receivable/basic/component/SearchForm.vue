<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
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
          spaceList: [],
        },
        formData: {
          ref: null,
          data: {
            customerName: '',
            chargeObjectId: '',
            chargeObjectType: '',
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
              value: 'customerName',
              type: 'input',
              el: {
                clearable: true,
              },
            },
          ],
        },
      };
    },
    async created() {
      this.getSpaceList(useProject().projectId);
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async handleEvent(ev, val) {
        switch (ev) {
          case 'projectId':
            this.getSpaceList(val);
            break;
          case 'chargeObjectId':
            const data = this.listTypeInfo.spaceList[val];
            this.$refs.search.formData.data.chargeObjectType = data?.type;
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
          alias: { label: 'fullName', value: 'customerId' },
        });
        this.$refs.search.formData.data.chargeObjectId = '';
        this.$refs.search.formData.data.chargeObjectType = '';
      },
    },
  };
</script>
