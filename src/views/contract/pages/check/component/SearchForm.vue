<template>
  <search-form-prefix :field-list="formData.fieldList" :list-type-info="listTypeInfo" :data="formData.data" :initSearch="false" />
</template>

<script>
  import { mapActions } from 'vuex';
  import SearchFormPrefix from '@/components/SearchFormPrefix/index.vue';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { FIELD_LIST } from '../constant/searchFields';

  export default {
    name: 'SearchFormPrefix',
    components: {
      SearchFormPrefix,
    },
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
    created() {
      this.getSelect();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async getSelect() {
        this.listTypeInfo.contractStatusList = await useDictionary('CNTRST');
      },
    },
  };
</script>
