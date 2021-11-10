<template>
  <div class="search-form">
    <!-- <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      :btnList="formData.btnList"
      inline
      label-width="100px"
      max-height="540px"
      @handleClick="handleClick"
    > -->
    <search-form-prefix
      :field-list="formData.fieldList"
      :list-type-info="listTypeInfo"
      :data="formData.data"
      labelWidth="110px"
    />
    <!-- </elm-form> -->
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useSearch } from '@/hooks/event/useSearch';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          feesCategoriesList: [],
        },
        formData: {
          data: {
            categoryId: '',
          },
          fieldList: [
            {
              label: '收费类别',
              value: 'categoryId',
              type: 'select',
              hidden: true,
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
      this.init();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        this.listTypeInfo.feesCategoriesList = await this.getSelectData({ apiName: 'feeCategoriesList' });
      },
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
