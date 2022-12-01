<template>
  <search-form-prefix :field-list="formData.fieldList" :list-type-info="listTypeInfo" :data="formData.data" />
</template>

<script>
  import { mapActions } from 'vuex';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          feesCategoriesList: [],
        },
        formData: {
          ref: null,
          data: {
            categoryId: '',
          },
          rules: {},
          fieldList: [
            {
              label: '收费类别',
              value: 'categoryId',
              type: 'select',
              list: 'feesCategoriesList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
          ],
        },
      };
    },
    async created() {
      this.getFeesCategoriesList();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async getFeesCategoriesList() {
        this.listTypeInfo.feesCategoriesList = await this.getSelectData({
          apiName: 'feeCategoriesList',
          params: { orderBuzCode: '01,02' },
        });
      },
    },
  };
</script>
