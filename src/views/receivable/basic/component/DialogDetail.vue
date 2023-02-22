<template>
  <div>
    <ReceivableDetail
      ref="ReceivableDetail"
      :dialogData="dialogData"
      :listTypeInfo="listTypeInfo"
      :detailType="'BASIC'"
      v-bind="$attrs"
      v-on="$listeners"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import ReceivableDetail from '@/components/ReceivableDetail/index.vue';

  export default {
    name: 'DialogDetail',
    props: ['dialogData'],
    components: {
      ReceivableDetail,
    },
    data() {
      return {
        listTypeInfo: {
          productList: {},
        },
      };
    },
    watch: {
      'dialogData.show': {
        handler(val) {
          if (val) {
            this.$nextTick(async () => {
              const { chargeObjectId, chargeObjectType, projectId, customerId, customerType } = this.dialogData.data;
              const _productList = this.getSelectData({
                apiName: 'isRelationProductList',
                params: {
                  chargeObjects: [{ chargeObjectId, chargeObjectType }],
                  customerId,
                  customerType,
                  projectId,
                },
                alias: { label: 'name', value: 'productId' },
              });
              const _getTableList = this.$refs.ReceivableDetail.getTableList();

              this.listTypeInfo.productList = await _productList;
              await _getTableList;
            });
          }
        },
      },
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
    },
  };
</script>
