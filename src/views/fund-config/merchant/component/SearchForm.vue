<template>
  <search-form-prefix
    ref="search"
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    :initSearch="false"
    :noInitParams="noInitParams"
    @handleEvent="handleEvent"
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
            accountNoList: [],
          },
          fieldList: FIELD_LIST,
        },
        noInitParams: {},
        deptIdList: [],
      };
    },
    async mounted() {
      await this.getFundsTreeList();
      await this.handleResult();
      this.allAccountNoList = this.listTypeInfo.accountNoList.map((i) => i.value);
      this.formData.data.accountNoList = [...this.allAccountNoList];
      await useSearch(this.formData.data);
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
        this.allDeptList = deptIdList;
        this.formData.data.deptId = deptIdList.join(',');
      },
      async getAccountNoList() {
        const { deptId } = this.formData.data;
        const deptIds = deptId.split(',');
        this.formData.data.projectIdList = deptIds;
        const { data } = deptIds?.length
          ? await Api.baseApi(
              {
                projectIds: deptIds,
              },
              'bankInfoList'
            )
          : { data: [] };
        const accountNoList = [];
        data.forEach((i) => {
          accountNoList.push({
            label: `${i.name} ${i.bankNo}`,
            value: i.bankNo,
          });
        });
        this.listTypeInfo.accountNoList = accountNoList;
      },
      async handleEvent(ev) {
        switch (ev) {
          case 'deptIdChange':
            await this.getAccountNoList();
            this.formData.data.accountNoList = [];
            break;
          default:
            break;
        }
      },
      async handleResult() {
        this.noInitParams = {
          accountNoList: this.allAccountNoList,
          deptId: this.allDeptList.join(','),
        };
        await this.getAccountNoList();
      },
    },
  };
</script>
