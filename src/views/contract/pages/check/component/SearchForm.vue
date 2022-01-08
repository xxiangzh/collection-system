<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    :initProjectId="true"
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
    created() {
      this.getSelect();
    },
    methods: {
      async getSelect() {
        this.listTypeInfo.contractStatusList = await useDictionary('CNTRST');
      },
      handleEvent(type, val) {
        switch (type) {
          case 'agreeDate':
            if (!val) {
              this.$set(this.formData.data, 'agreeDateStart', undefined);
              this.$set(this.formData.data, 'agreeDateEnd', undefined);
            } else {
              this.$set(this.formData.data, 'agreeDateStart', val[0]);
              this.$set(this.formData.data, 'agreeDateEnd', val[1]);
            }
            break;
          default:
            break;
        }
      },
    },
  };
</script>
