<template>
  <div class="search-form">
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      :btnList="formData.btnList"
      @handleClick="handleClick"
      inline
      label-width="100px"
    >
    </elm-form>
  </div>
</template>

<script>
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { useSearch } from '@/hooks/event/useSearch';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          cType: [],
          bType: [],
        },
        formData: {
          ref: null,
          data: {
            projectName: '',
            parkName: '',
            type: null,
            businessType: null,
            ownerName: '',
          },
          rules: {},
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
          fieldList: [
            {
              label: '物业项目',
              value: 'projectName',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              label: '收费类别',
              value: 'type',
              type: 'select',
              list: 'cType',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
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
    async created() {
      this.listTypeInfo.bType = await useDictionary('CLTTP');
    },
    methods: {
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            useSearch(this.formData.data);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
