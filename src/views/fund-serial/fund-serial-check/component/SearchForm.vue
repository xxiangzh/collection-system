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
          deptList: [],
          checkDescriptionList: [
            { label: '当日余额=上日余额+交易金额合计', value: '当日余额=上日余额+交易金额合计' },
            { label: '上日余额不存在', value: '上日余额不存在' },
            { label: '当日余额不存在', value: '当日余额不存在' },
            { label: '校验余额不平', value: '校验余额不平' },
          ],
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
        },
      },
      'formData.data.accountNoArr': {
        handler(val) {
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
        const { deptId } = this.formData.data;
        const deptIds = deptId ? deptId.split(',') : this.deptIdList;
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
          checkResult: this.formData.data.checkResult,
        };
        this.$emit('handleResult');
      },
      async handleEvent(ev, val) {
        switch (ev) {
          case 'tranTime':
            this.formData.data.tranTimeStart = val ? val[0] : '';
            this.formData.data.tranTimeEnd = val ? val[1] : '';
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
<style lang="scss">
  .account-no-select-popper {
    max-width: 500px !important;
  }
</style>
