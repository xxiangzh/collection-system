<template>
  <div class="search-form">
    <search-form-prefix :field-list="formData.fieldList" :list-type-info="listTypeInfo" :data="formData.data" />
  </div>
</template>

<script>
  // import { mapActions } from 'vuex';
  import { useSearch } from '@/hooks/event/useSearch';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {},
        formData: {
          data: {
            productName: '',
            orderBuzCode: '03',
          },
          fieldList: [
            {
              label: '收费项',
              value: 'productName',
              type: 'input',
              el: {
                clearable: true,
              },
            },
          ],
        },
      };
    },
    async created() {
      // this.init();
    },
    methods: {
      // ...mapActions('selects', ['getSelectData']),
      // async init() {
      //   this.listTypeInfo.feesCategoriesList = await this.getSelectData({ apiName: 'feeCategoriesList' });
      // },
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            useSearch(this.formData.data);
            this.$emit('search');
            break;
          case 'reset':
            await this.formData.ref.resetFields();
            break;
          default:
            break;
        }
      },
    },
  };
</script>
