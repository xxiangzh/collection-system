<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    :initSearch="false"
    :initProjectId="true"
    :noInitParams="noInitParams"
    ref="search"
    @handleEvent="handleEvent"
    @handleResult="getStatisticData"
  />
</template>

<script>
  import { mapActions } from 'vuex';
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
        noInitParams: {},
      };
    },
    watch: {
      fData: {
        handler({ data, noInitParams }) {
          this.noInitParams = noInitParams;
          this.formData.data = { ...this.formData.data, ...data };
        },
      },
    },
    async created() {
      this.listTypeInfo.contractStatusList = await useDictionary('CNTRST');
    },
    methods: {
      ...mapActions('statistics', ['getStatisticData']),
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
