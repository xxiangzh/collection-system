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
  import { FIELD_LIST } from '../constant/searchFields';
  import { OR_BOOLEAN, collectionTypes, parkCollectionTypes } from '@/enums/commonEnum';
  import { deepClone } from '@/utils/util';

  const PAYMENT_LIST = deepClone({
    ...collectionTypes,
    ...parkCollectionTypes,
  });
  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          orList: OR_BOOLEAN,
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
        },
        formData: {
          ref: null,
          data: {},
          fieldList: FIELD_LIST,
        },
      };
    },
    methods: {
      handleEvent(ev) {
        switch (ev) {
          default:
            break;
        }
      },
    },
  };
</script>
<style lang="scss" scoped></style>
