<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="realListTypeInfo"
    :data="formData.data"
    initProjectId
    @handleEvent="handleEvent"
  >
  </search-form-prefix>
</template>

<script>
  import { FIELD_LIST } from '../constant/searchFields';
  import { getProductList } from '../service/interactors';

  export default {
    name: 'SearchForm',
    props: {
      listTypeInfo: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {
        formData: {
          data: {
            categoryId: undefined,
            isEnabled: undefined,
            name: '',
          },
          fieldList: FIELD_LIST,
        },
        productList: [],
      };
    },
    created() {
      this.getProductList();
    },
    computed: {
      realListTypeInfo() {
        return { ...this.listTypeInfo, productList: this.productList };
      },
    },
    methods: {
      async getProductList() {
        this.productList = await getProductList({
          categoryId: this.formData.data.categoryId,
          isIncludeDisabled: false,
        });
      },
      handleEvent(ev) {
        switch (ev) {
          case 'categoryId':
            this.getProductList();
            break;
          default:
            break;
        }
      },
    },
  };
</script>
