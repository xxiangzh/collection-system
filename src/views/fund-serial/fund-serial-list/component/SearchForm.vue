<template>
  <search-form-prefix
    ref="search"
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
    :initSearch="false"
  >
  </search-form-prefix>
</template>

<script>
  import { mapActions } from 'vuex';
  import { FIELD_LIST } from '../constant/searchFields';
  import { useSearch } from '@/hooks/event/useSearch';

  export default {
    name: 'SearchForm',
    props: {
      data: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {
        listTypeInfo: {
          accountNoList: [], // 收款银行账户
          claimWayList: [
            { label: '手动认领', value: 'HAND' },
            { label: '自动认领', value: 'AUTO' },
            { label: '组合认领', value: 'MIX' },
          ], // 认领方式
          serialTypeList: [
            { label: '转账', value: 'TRA' },
            { label: '提现', value: 'WIT' },
          ], // 类型
        },
        formData: {
          ref: null,
          data: this.data,
          fieldList: FIELD_LIST,
        },
      };
    },
    watch: {
      'formData.data.projectId': {
        async handler(val, oldVal) {
          if (val) {
            await this.getAccountNoList();
            this.formData.data.accountNoArr = [];
            if (!oldVal) {
              this.$nextTick(() => {
                useSearch(this.formData.data);
              });
            }
          }
        },
      },
      'formData.data.accountNoArr': {
        handler(val) {
          console.log('formData.data.accountNoArr', val);
          this.formData.data.accountNoList = val && val.length > 0 ? val : this.listTypeInfo.accountNoList.map((i) => i.value);
        },
      },
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('selects', ['getSelectData']),
      async getAccountNoList() {
        console.log('getAccountNoList');
        this.listTypeInfo.accountNoList = [
          { label: '8110301013100420223', value: '8110301013100420223' },
          { label: '745857940861', value: '745857940861' },
        ];
      },
      async handleEvent(ev, val) {
        switch (ev) {
          // case 'projectId':
          //   this.formData.data.accountNoList = [];
          //   this.getAccountNoList();
          //   break;
          case 'tranTime':
            this.formData.data.tranTimeStart = val ? val[0] : '';
            this.formData.data.tranTimeEnd = val ? val[1] : '';
            break;
          case 'tranAmount':
            this.formData.data.tranAmountStart = val ? val[0] : '';
            this.formData.data.tranAmountEnd = val ? val[1] : '';
            break;
          default:
            break;
        }
      },
    },
  };
</script>
<style lang="scss" scoped></style>
