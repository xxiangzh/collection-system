<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    :noInitParams="noInitParams"
    @handleEvent="handleEvent"
    @handleResult="handleResult"
    projectMultiKey="projectIdList"
  />
</template>

<script>
  import { FIELD_LIST } from '../constant/fields';
  import Api from '@/views/fund-serial/fund-serial-list/service/api';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          accountNoList: [],
          stateList: [
            { label: '待存现', value: false },
            { label: '已存现', value: true },
          ],
          claimStateList: [
            { label: '未认领', value: false },
            { label: '已认领', value: true },
          ],
        },
        formData: {
          ref: null,
          data: {
            accountNoList: [],
          },
          fieldList: FIELD_LIST,
        },
        noInitParams: {},
      };
    },
    watch: {
      'formData.data.projectIdList': {
        async handler(val) {
          this.formData.data.accountNoList = [];
          if (val?.length) {
            await this.getAccountNoList();
          }
        },
      },
    },
    methods: {
      async getAccountNoList() {
        const { data } = await Api.baseApi({ projectIds: this.formData.data.projectIdList }, 'bankInfoList');
        const accountNoList = [];
        data.forEach((i) => {
          accountNoList.push({
            label: `${i.name} ${i.bankNo}`,
            value: i.bankNo,
          });
        });
        this.listTypeInfo.accountNoList = accountNoList;
      },
      async handleEvent(ev, val) {
        switch (ev) {
          case 'depDate':
            this.formData.data.depDateStart = val ? val[0] : '';
            this.formData.data.depDateEnd = val ? val[1] : '';
            break;
          default:
            break;
        }
      },
      async handleResult() {
        this.noInitParams = {
          projectIdList: this.formData.data.projectIdList,
        };
      },
    },
  };
</script>
