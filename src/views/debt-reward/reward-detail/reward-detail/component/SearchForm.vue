<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
    labelWidth="98px"
  >
    <template #form-staffName>
      <el-input v-model.lazy.trim="formData.data.staffName" placeholder="请输入员工姓名" clearable class="input-with-select">
        <el-select v-model="formData.data.rewardPersonType" slot="prepend">
          <el-option
            v-for="item in listTypeInfo.rewardPersonTypeList"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          ></el-option>
        </el-select>
      </el-input>
    </template>
  </search-form-prefix>
</template>

<script>
  import { FIELD_LIST } from '../constant/searchFields';
  import { REVOKE_STATUS } from '../constant/index';
  import Api from '../service/api';
  import { bizTypeList } from '../../../reward-setting/constant/enums';
  import { getSystemId } from '@/utils/auth';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          revokeStatusList: REVOKE_STATUS,
          rewardPersonTypeList: [],
          bizTypeList,
          clearSceneTypeList: [
            { label: '可提现', value: 'Entry' },
            { label: '待提现', value: 'WaitEntry' },
            { label: '成本扣款', value: 'CostDeduct' },
          ],
        },
        formData: {
          ref: null,
          data: {
            rewardPersonType: '',
            bizType: 'CLEAR',
          },
          fieldList: FIELD_LIST,
        },
      };
    },
    created() {
      // 收费系统只能查看清欠奖励的
      const systemId = getSystemId();
      this.formData.data.bizType = systemId === '8' ? 'CLEAR' : '';
      this.$findItem(this.formData.fieldList, 'bizType').show = systemId === '8' ? false : true;
    },
    mounted() {
      this.init();
    },
    methods: {
      handleEvent(ev, val) {
        switch (ev) {
          case 'transferTime':
            const [transferTimeBegin, transferTimeEnd] = val || [];
            this.$set(this.formData.data, 'transferTimeBegin', transferTimeBegin);
            this.$set(this.formData.data, 'transferTimeEnd', transferTimeEnd);
            break;
          case 'paidTime':
            const [paidTimeBegin, paidTimeEnd] = val || [];
            this.$set(this.formData.data, 'paidTimeBegin', paidTimeBegin);
            this.$set(this.formData.data, 'paidTimeEnd', paidTimeEnd);
            break;
          default:
            break;
        }
      },
      async init() {
        const { data } = await Api.baseApi({}, 'getbonustype');
        this.listTypeInfo.rewardPersonTypeList = [{ label: '全部角色', value: '' }].concat(
          data.map(({ code, name }) => ({ label: name, value: code }))
        );
      },
    },
  };
</script>
<style lang="scss" scoped>
  .input-with-select {
    width: 240px;
    ::v-deep .el-input-group__prepend {
      background-color: #fff;
      & + .el-input__inner {
        padding-right: 15px !important;
      }
    }
    .el-select {
      width: 112px;
      color: #606266;
      ::v-deep .el-input__inner {
        line-height: 34px !important;
      }
    }
  }
</style>
