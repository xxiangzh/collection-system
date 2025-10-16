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
    <template v-slot:form-deptId>
      <elm-tree-select
        ref="treeSelect"
        :check-strictly="true"
        :default-props="{
          label: 'name',
          value: 'id',
          disabled(data) {
            return !data.isAssigned;
          },
        }"
        :options="listTypeInfo.deptList"
        :disabled="false"
        :showCheckbox="true"
        v-model="formData.data.deptId"
        clearable
        filterable
        @change="(val, node) => handleCheck(node, val, 'treeSelect')"
      >
      </elm-tree-select>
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
          deptList: [],
          dataSourceList: [
            { label: '手工导入', value: 'HAND' },
            { label: '天元司库', value: 'TYSK' },
          ], // 数据来源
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
    methods: {
      ...mapActions('table', ['getTableData']),
      ...mapActions('selects', ['getSelectData']),
      async getFundsTreeList() {
        this.listTypeInfo.deptList = await getFundsTreeList();
        const deptIdList = [];
        const flatId = (arr = []) => {
          arr.forEach((item) => {
            item.isAssigned && deptIdList.push(item.id);
            flatId(item.children);
          });
        };
        flatId(this.listTypeInfo.deptList);
        this.deptIdList = deptIdList;
      },
      async getAccountNoList() {
        console.log('getAccountNoList');
        const { deptId } = this.formData.data;
        const deptIds = deptId ? deptId.split(',') : this.deptIdList;
        const { data } = deptIds?.length
          ? await Api.baseApi(
              {
                projectIds: deptIds,
                // deptIds,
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
      handleCheck(node, val, treeName) {
        const setChildrenChecked = (childNode, isCheck, tn) => {
          childNode.forEach((item) => {
            if (item.isAssigned) {
              this.$refs[tn].$refs.selectTree.setChecked(item.id, isCheck);
            }
            item.children && item.children.length > 0 && setChildrenChecked(item.children, isCheck, tn);
          });
        };
        const isChecked = val.split(',').includes(`${node.id}`);
        setChildrenChecked(node.children, isChecked, treeName);
        this.formData.data.deptId = this.$refs[treeName].$refs.selectTree.getCheckedKeys().join(',');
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
