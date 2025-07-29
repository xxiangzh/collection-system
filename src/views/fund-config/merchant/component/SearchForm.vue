<template>
  <search-form-prefix
    ref="search"
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    :initSearch="false"
    :noInitParams="noInitParams"
    @handleResult="handleResult"
    resetSearchFields
  >
  </search-form-prefix>
</template>

<script>
  import { useSearch } from '@/hooks/event/useSearch';
  import { OR_NUM } from '@/enums/commonEnum';
  import { FIELD_LIST } from '../constant/searchFields';
  import Api from '@/views/fund-serial/fund-serial-list/service/api';
  import { getFundsTreeList } from '@/views/fund-serial/fund-serial-list/service/interactors';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          accountNoList: [], // 本方开户行账户
          fundTranTypeList: [
            { label: '收入', value: 'IN' },
            { label: '支出', value: 'OUT' },
          ], // 交易类型
          deptList: [],
          enableList: OR_NUM,
        },
        formData: {
          ref: null,
          data: {
            accountNoArr: [],
          },
          fieldList: FIELD_LIST,
        },
        noInitParams: {},
        accountNoMap: {},
        deptIdList: [],
      };
    },
    watch: {
      'formData.data.deptId': {
        async handler(val, oldVal) {
          // eslint-disable-next-line no-param-reassign
          val = val ? val.split(',') : [];
          // eslint-disable-next-line no-param-reassign
          oldVal = oldVal ? oldVal.split(',') : [];
          if (!this.isInitFundsTreeList) {
            this.isInitFundsTreeList = true;
            await this.getFundsTreeList();
          }
          await this.getAccountNoList();
          this.formData.data.accountNoArr = [];
          if (!oldVal?.length && !this.isInit) {
            this.isInit = true;
            this.$nextTick(async () => {
              await useSearch(this.formData.data);
              this.handleResult();
            });
          }
        },
      },
      'formData.data.accountNoArr': {
        handler(val) {
          console.log('formData.data.accountNoArr', val);
          this.formData.data.accountNoList = val && val.length > 0 ? val : this.listTypeInfo.accountNoList.map((i) => i.value);
        },
      },
    },
    methods: {
      async getFundsTreeList() {
        this.listTypeInfo.deptList = await getFundsTreeList();
        const deptIdList = [];
        const flatId = (arr = []) => {
          arr.forEach((item) => {
            deptIdList.push(item.id);
            flatId(item.children);
          });
        };
        flatId(this.listTypeInfo.deptList);
        this.deptIdList = deptIdList;
      },
      async getAccountNoList() {
        const { deptId } = this.formData.data;
        const deptIds = deptId ? deptId.split(',') : this.deptIdList;
        this.formData.data.projectIdList = deptIds;
        const { data } = deptIds?.length
          ? await Api.baseApi(
              {
                deptIds,
              },
              'bankInfoList'
            )
          : { data: [] };
        const accountNoList = [];
        data.forEach((i) => {
          this.accountNoMap[i.bankNo] = i;
          accountNoList.push({
            label: `${i.name} ${i.bankNo}`,
            value: i.bankNo,
          });
        });
        this.listTypeInfo.accountNoList = accountNoList;
      },
      handleResult() {
        this.noInitParams = {
          accountNoList: this.listTypeInfo.accountNoList.map((i) => i.value),
          deptId: this.formData.data.deptId,
        };
      },
    },
  };
</script>
