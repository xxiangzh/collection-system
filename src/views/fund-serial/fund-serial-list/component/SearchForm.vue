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
    projectMultiKey="projectIdList"
    resetSearchFields
  >
    <template v-slot:form-tranAmount>
      <div class="input-range">
        <el-input v-model="formData.data.tranAmountStart" v-inputLimit="{ limit: 2, type: '+', min: 0 }" @blur="blur('min')" />
        <span>-</span>
        <el-input v-model="formData.data.tranAmountEnd" v-inputLimit="{ limit: 2, type: '+', min: 0 }" @blur="blur('max')" />
      </div>
    </template>
    <template v-slot:form-tranTime>
      <el-date-picker
        v-model="formData.data.tranTime"
        v-bind="tranTimeEl"
        @change="handleEvent('tranTime', formData.data.tranTime)"
        @blur="tranTimeEl.setDisabledDate()"
      />
    </template>
  </search-form-prefix>
</template>

<script>
  import { mapActions } from 'vuex';
  import { FIELD_LIST, generateTimeEl } from '../constant/searchFields';
  import { useSearch } from '@/hooks/event/useSearch';
  import Api from '../service/api';
  import { getFundsTreeList } from '../service/interactors';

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
          accountNoList: [], // 本方开户行账户
          allocWayList: [
            { label: '手动平账', value: 'HAND' },
            { label: '自动平账', value: 'AUTO' },
            { label: '组合平账', value: 'MIX' },
          ], // 平账方式
          serialTypeList: [
            { label: '转账', value: 'TRA' },
            { label: '提现', value: 'WIT' },
          ], // 类型
          fundTranTypeList: [
            { label: '收入', value: 'IN' },
            { label: '支出', value: 'OUT' },
          ], // 交易类型
          deptListExcludeProject: [],
          deptList: [],
        },
        formData: {
          ref: null,
          data: this.data,
          fieldList: FIELD_LIST,
        },
        noInitParams: {},
        accountNoMap: {},
        tranTimeEl: generateTimeEl(),
        deptIdList: [],
      };
    },
    watch: {
      // 'formData.data.projectIdList': {
      'formData.data.deptId': {
        async handler(val, oldVal) {
          // eslint-disable-next-line no-param-reassign
          val = val ? val.split(',') : [];
          // eslint-disable-next-line no-param-reassign
          oldVal = oldVal ? oldVal.split(',') : [];
          // if (val?.length) {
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
          // }
        },
      },
      'formData.data.accountNoArr': {
        handler(val) {
          console.log('formData.data.accountNoArr', val);
          this.formData.data.accountNoList = val && val.length > 0 ? val : this.listTypeInfo.accountNoList.map((i) => i.value);
        },
      },
    },
    async created() {
      this.listTypeInfo.deptList = await getFundsTreeList();
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('selects', ['getSelectData']),
      async getFundsTreeList() {
        this.listTypeInfo.deptListExcludeProject = await getFundsTreeList({ isIncludeProject: false });
        const deptIdList = [];
        const flatId = (arr = []) => {
          arr.forEach((item) => {
            deptIdList.push(item.id);
            flatId(item.children);
          });
        };
        flatId(this.listTypeInfo.deptListExcludeProject);
        this.deptIdList = deptIdList;
      },
      async getAccountNoList() {
        console.log('getAccountNoList');
        const { deptId } = this.formData.data;
        const deptIds = deptId ? deptId.split(',') : this.deptIdList;
        const { data } = deptIds?.length
          ? await Api.baseApi(
              {
                // projectIds: this.formData.data.projectIdList,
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
          // projectIdList: [...this.formData.data.projectIdList],
          deptId: this.formData.data.deptId,
          allocStateList: this.formData.data.allocStateList,
        };
        this.$emit('handleResult');
      },
      async handleEvent(ev, val) {
        switch (ev) {
          // case 'projectIdList':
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
