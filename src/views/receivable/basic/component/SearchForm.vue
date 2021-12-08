<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
  />
</template>

<script>
  import { mapActions } from 'vuex';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {},
        formData: {
          ref: null,
          data: {
            customerName: '',
            roomName: '',
          },
          fieldList: [
            {
              label: '收费对象',
              value: 'roomName',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              label: '业主名称',
              value: 'customerName',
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
      ...mapActions('selects', ['getSelectData']),
      async handleEvent(ev) {
        switch (ev) {
          default:
            break;
        }
      },
    },
  };
</script>
