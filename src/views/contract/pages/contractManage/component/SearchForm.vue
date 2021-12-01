<template>
  <search-form-prefix
    ref="seac"
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    :initSearch="false"
  />
</template>

<script>
  import SearchFormPrefix from '@/components/SearchFormPrefix/index.vue';
  import { useDictionary } from '@/hooks/data/useDictsData';
  import { FIELD_LIST } from '../constant/searchFields';

  export default {
    name: 'SearchFormPrefix',
    components: {
      SearchFormPrefix,
    },
    props: ['fData'],
    data() {
      return {
        listTypeInfo: {
          contractStatusList: [],
        },
        formData: {
          ref: null,
          data: {},
          fieldList: FIELD_LIST,
        },
      };
    },
    watch: {
      fData: {
        handler(v) {
          this.formData.data = { ...this.formData.data, ...v };
        },
      },
    },
    async created() {
      this.listTypeInfo.contractStatusList = await useDictionary('CNTRST');
    },
  };
</script>
