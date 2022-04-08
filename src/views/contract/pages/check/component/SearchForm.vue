<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    :initSearch="false"
    :initProjectId="true"
    ref="search"
    @handleEvent="handleEvent"
  />
</template>

<script>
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
    mounted() {
      this.$emit('update:ref', this.$refs.search);
    },
    methods: {
      async getSelect() {
        this.listTypeInfo.contractStatusList = await useDictionary('CNTRST');
      },
      handleEvent(type, val) {
        switch (type) {
          case 'agreeDate':
            if (!val) {
              this.$refs.search.formData.data.agreeDateStart = undefined;
              this.$refs.search.formData.data.agreeDateEnd = undefined;
            } else {
              this.$refs.search.formData.data.agreeDateStart = val[0];
              this.$refs.search.formData.data.agreeDateEnd = val[1];
            }
            break;
          default:
            break;
        }
      },
    },
  };
</script>
