<template>
  <div>
    <search-form-prefix
      :field-list="formData.fieldList"
      :list-type-info="listTypeInfo"
      :data="formData.data"
      resetSearchFields
      :initProjectList="false"
    />
  </div>
</template>

<script>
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
    methods: {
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
