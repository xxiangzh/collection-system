<template>
  <search-form-prefix :field-list="formData.fieldList" :list-type-info="listTypeInfo" :data="formData.data" />
</template>

<script>
  import { mapState } from 'vuex';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {},
        formData: {
          data: {
            tenantId: '',
          },
          fieldList: [],
        },
      };
    },
    computed: {
      ...mapState({
        userData: (state) => state.user.userData,
      }),
    },
    created() {
      this.formData.data.tenantId = this.userData.tenantId;
    },
  };
</script>
