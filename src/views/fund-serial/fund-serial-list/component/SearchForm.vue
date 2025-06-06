<template>
  <search-form-prefix
    ref="search"
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
    :initSearch="false"
    :noInitParams="noInitParams"
    @handleResult="handleResult"
  >
    <template v-slot:form-tranAmount>
      <div class="input-range">
        <el-input v-model="formData.data.tranAmountStart" v-inputLimit="{ limit: 2, type: '+', min: 0 }" @blur="blur('min')" />
        <span>-</span>
        <el-input v-model="formData.data.tranAmountEnd" v-inputLimit="{ limit: 2, type: '+', min: 0 }" @blur="blur('max')" />
      </div>
    </template>
  </search-form-prefix>
</template>

<script>
  import { mapActions } from 'vuex';
  import { FIELD_LIST } from '../constant/searchFields';
  import { useSearch } from '@/hooks/event/useSearch';
  import Api from '../service/api';

  export default {
    name: 'SearchForm',
    props: {
      data: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {
        listTypeInfo: {
          accountNoList: [], // 收款银行账户
          claimWayList: [
            { label: '手动认领', value: 'HAND' },
            { label: '自动认领', value: 'AUTO' },
            { label: '组合认领', value: 'MIX' },
          ], // 认领方式
          serialTypeList: [
            { label: '转账', value: 'TRA' },
            { label: '提现', value: 'WIT' },
          ], // 类型
        },
        formData: {
          ref: null,
          data: this.data,
          fieldList: FIELD_LIST,
        },
        noInitParams: {},
        accountNoMap: {},
      };
    },
    watch: {
      'formData.data.projectId': {
        async handler(val, oldVal) {
          if (val) {
            await this.getAccountNoList();
            this.formData.data.accountNoArr = [];
            if (!oldVal && !this.isInit) {
              this.isInit = true;
              this.$nextTick(async () => {
                await useSearch(this.formData.data);
                this.handleResult();
              });
            }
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
      ...mapActions('table', ['getTableData']),
      ...mapActions('selects', ['getSelectData']),
      async getAccountNoList() {
        console.log('getAccountNoList');
        const { data } = await Api.baseApi(
          {
            projectIds: [this.formData.data.projectId],
          },
          'bankInfoList'
        );
        const accountNoList = [];
        data.forEach((i) => {
          this.accountNoMap[i.bankNo] = i;
          accountNoList.push({
            label: `${i.name} ${i.bankNo}`,
            value: i.bankNo,
          });
        });
        this.listTypeInfo.accountNoList = accountNoList;
        // if (import.meta.env.VITE_MODE_API_KEY === 'localhost') {
        //   this.listTypeInfo.accountNoList =
        //     {
        //       5000343: [
        //         { label: '8110301013100420223', value: '8110301013100420223' },
        //         { label: '745857940861', value: '745857940861' },
        //       ],
        //       5000363: [{ label: '745857940861', value: '745857940861' }],
        //     }[this.formData.data.projectId] || [];
        // }
      },
      handleResult() {
        this.noInitParams = {
          accountNoList: this.listTypeInfo.accountNoList.map((i) => i.value),
        };
        this.$emit('handleResult');
      },
      async handleEvent(ev, val) {
        switch (ev) {
          // case 'projectId':
          //   this.formData.data.accountNoList = [];
          //   this.getAccountNoList();
          //   break;
          case 'tranTime':
            this.formData.data.tranTimeStart = val ? val[0] : '';
            this.formData.data.tranTimeEnd = val ? val[1] : '';
            break;
          case 'tranAmount':
            this.formData.data.tranAmountStart = val ? val[0] : '';
            this.formData.data.tranAmountEnd = val ? val[1] : '';
            break;
          default:
            break;
        }
      },
      blur(type) {
        const { tranAmountStart, tranAmountEnd } = this.formData.data;
        switch (type) {
          case 'min':
            const max = tranAmountEnd != null ? tranAmountEnd : 99999999999;
            if (this.Big(tranAmountStart || 0).gt(max)) {
              this.formData.data.tranAmountStart = max;
            }
            break;
          case 'max':
            const min = tranAmountStart != null ? tranAmountStart : 0;
            if (this.Big(tranAmountEnd || 0).lt(min)) {
              this.formData.data.tranAmountEnd = min;
            }
            break;
          default:
            break;
        }
      },
    },
  };
</script>
<style lang="scss" scoped>
  .input-range {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 240px;
    border-radius: 4px;
    border: 1px solid #ddd;
    &::v-deep {
      .el-input {
        display: flex;
      }
      input {
        border: none;
      }
    }
  }
</style>
<style lang="scss">
  .account-no-select-popper {
    max-width: 500px !important;
  }
</style>
