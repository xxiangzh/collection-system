<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
  >
  </search-form-prefix>
</template>

<script>
  import { mapActions } from 'vuex';
  import { FIELD_LIST } from '../constant/searchFields';
  import { chargeBusinessTypeList, OR } from '@/enums/commonEnum';
  import { deepClone } from '@/utils/util';

  const PAYMENT_LIST = deepClone({
    ...chargeBusinessTypeList,
  });
  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          chargeBusinessTypeList: PAYMENT_LIST,
          sharingWayList: [
            {
              label: '比例分账',
              value: 'RATIO',
            },
            {
              label: '保底分账',
              value: 'BAIL',
            },
          ],
          categoryList: [],
          orList: OR,
        },
        formData: {
          ref: null,
          data: {
            sharingWay: 'BAIL',
            categoryIdList: [],
          },
          fieldList: FIELD_LIST,
        },
      };
    },
    async created() {
      const categoryList = await this.getSelectData({
        apiName: 'categoryListSimple',
        alias: { label: 'name', value: 'id' },
        params: {
          orderBuzCodeList: ['01', '02'],
        },
      });
      this.listTypeInfo.categoryList = categoryList;
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      handleEvent(ev, val) {
        switch (ev) {
          case 'payTime':
            const [payTimeStart, payTimeEnd] = val || [];
            this.$set(this.formData.data, 'payTimeStart', payTimeStart);
            this.$set(this.formData.data, 'payTimeEnd', payTimeEnd);
            break;
          case 'sharingTime':
            const [sharingTimeStart, sharingTimeEnd] = val || [];
            this.$set(this.formData.data, 'sharingTimeStart', sharingTimeStart);
            this.$set(this.formData.data, 'sharingTimeEnd', sharingTimeEnd);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
<style lang="scss" scoped></style>
