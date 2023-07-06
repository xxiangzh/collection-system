<template>
  <div class="search-form">
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :btnList="formData.btnList"
      :rules="formData.rules"
      @handleClick="handleClick"
      inline
      label-width="auto"
    />
  </div>
</template>

<script>
  import { useSearch } from '@/hooks/event/useSearch';

  export default {
    name: 'SearchForm',
    data() {
      return {
        formData: {
          ref: null,
          data: {},
          rules: {},
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
          fieldList: [
            {
              label: '短信组合名称',
              value: 'name',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              label: '短信组合编码',
              value: 'code',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              type: 'button',
              className: 'form-item--btns',
            },
          ],
        },
      };
    },
    methods: {
      async handleClick(evName) {
        switch (evName) {
          case 'search': {
            useSearch(this.formData.data);
            break;
          }
          case 'reset':
            await this.formData.ref.resetFields();
            useSearch(this.formData.data);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
