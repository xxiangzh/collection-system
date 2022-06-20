<template>
  <div>
    <elm-form
      className="spaceBetween"
      :ref-obj.sync="formData.ref.SettlementTerms"
      :data="formData.data"
      :field-list="fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfoList"
      @handleEvent="handleEvent"
      inline
      label-width="140px"
      label-position="top"
    >
      <template v-slot:form-businessEmployeeName>
        <el-autocomplete
          style="width: 100%"
          :disabled="$route.meta.typeName === 'detail'"
          :value="formData.data.businessEmployeeName"
          @input="(val) => $set(formData.data, 'businessEmployeeName', val)"
          :fetch-suggestions="businessEmployeeSelect"
          @select="formData.ref.SettlementTerms.validateField('businessEmployeeName')"
          placeholder="请输入业务员"
          :trigger-on-focus="false"
          :clearable="true"
        />
      </template>
      <template v-slot:form-rentDateMonth>
        <div style="display: flex">
          <el-input
            :disabled="$route.meta.typeName === 'detail'"
            placeholder="请输入数字"
            type="number"
            style="flex-shrink: 0.7; margin-right: 10px"
            :value="formData.data.rentDateMonth"
            @input="(val) => $set(formData.data, 'rentDateMonth', val)"
          >
            <template slot="prepend">周期第</template>
            <template slot="append">月</template>
          </el-input>
          <el-input
            :disabled="$route.meta.typeName === 'detail'"
            placeholder="请输入日期"
            type="number"
            :value="formData.data.rentDateDay"
            @input="(val) => $set(formData.data, 'rentDateDay', val)"
          >
            <template slot="append">日</template>
          </el-input>
        </div>
      </template>
      <template v-slot:form-penalExceedDays>
        <el-input
          :disabled="$route.meta.typeName === 'detail'"
          placeholder="请输入逾期天数"
          type="number"
          :value="formData.data.penalExceedDays"
          @input="(val) => $set(formData.data, 'penalExceedDays', val)"
        >
          <template slot="prepend">逾期</template>
          <template slot="append">日</template>
        </el-input>
      </template>
      <template v-slot:form-penalRatePercent>
        <el-input
          :disabled="$route.meta.typeName === 'detail'"
          placeholder="请输入违约金比例"
          :value="formData.data.penalRatePercent"
          v-inputLimit="{ limit: 2, type: '+' }"
          @input="
            (val) => {
              if (!(val > 100000000)) {
                $set(formData.data, 'penalRate', parseFloat(val) / 100);
                $set(formData.data, 'penalRatePercent', val);
              } else {
                $set(formData.data, 'penalRate', '');
                $set(formData.data, 'penalRatePercent', '');
              }
            }
          "
        >
          <template slot="append">%</template>
        </el-input>
      </template>
      <template v-slot:form-autoRenewTerm>
        <el-input
          :disabled="$route.meta.typeName === 'detail'"
          placeholder="请输入续约时长"
          type="text"
          :value="formData.data.autoRenewTerm"
          @input="(val) => $set(formData.data, 'autoRenewTerm', val.replace(/\D/g, ''))"
        >
          <template slot="append">个月</template>
        </el-input>
      </template>
    </elm-form>
  </div>
</template>

<script lang="jsx">
  import { mapState } from 'vuex';
  import { deepClone } from '@/utils/util';
  import { FIELD_LIST_DETAIL_MESSAGE } from '../constant/fields';
  import Api from '../service/api';

  export default {
    // 结算条款及其他信息
    props: {
      formData: {
        default: {},
      },
    },
    data() {
      return {
        fieldList: deepClone(FIELD_LIST_DETAIL_MESSAGE),
        listTypeInfoList: {
          autoRenewList: [
            { label: '是', value: true },
            { label: '否', value: false },
          ],
        },
      };
    },
    computed: {
      ...mapState('user', ['userData']),
    },
    watch: {
      'formData.data.projectId': {
        async handler(id) {
          if (id) {
            const PromiseEmployeeData = Api.coreApi({ projectId: id }, 'employeeList');
            const PromisePartaDetailsData = Api.coreApi({ id }, 'partaDetails');
            const employeeData = await PromiseEmployeeData;
            const partaDetailsData = await PromisePartaDetailsData;
            this.listTypeInfoList.employeeList = employeeData.data.map((i) => {
              return { ...i, value: i.name };
            });
            this.$set(this.formData, 'data', {
              ...this.formData.data,
              partaCompanyId: partaDetailsData.data.parentId,
              partaCompanyName: partaDetailsData.data.parentName,
              // businessEmployeeName: this.listTypeInfoList.employeeList.find((item) => item.mobile === this.userData.mobile)?.id,
            });
          } else {
            this.listTypeInfoList.employeeList = undefined;
            this.$set(this.formData, 'data', {
              ...this.formData.data,
              partaCompanyId: '',
              partaCompanyName: '',
              businessEmployeeName: '',
            });
          }
          this.$nextTick(() => {
            this.formData.ref.SettlementTerms.validateField('partaCompanyName');
          });
        },
      },
      'formData.data.rentDateDay': {
        handler() {
          this.$nextTick(() => {
            this.formData.ref.SettlementTerms.validateField('rentDateMonth');
          });
        },
      },
    },
    async created() {
      this.showAutoRenewTerm(this.formData.data.isAutoRenew);
      if (!this.$route.params.id) {
        const activeStrArr = this.$route.meta.activeMenu.split('/');
        const { data } = await Api.baseApi({}, `get-${activeStrArr[activeStrArr.length - 1]}-no`);
        this.$set(this.formData.data, 'contractNo', data);
      }
      // 详情时禁止更改
      if (this.$route.meta.typeName === 'detail') {
        this.fieldList = deepClone(this.fieldList).map((item) => {
          return {
            ...item,
            el: { ...item.el, disabled: true },
          };
        });
      } else if (this.$route.meta.typeName === 'renew' || this.$route.meta.typeName === 'modify') {
        // 如果是续签或者变更时
        const disabledProps = new Set(['partaCompanyName']);
        this.fieldList = deepClone(this.fieldList).map((item) => {
          if (disabledProps.has(item.value)) {
            item.el = {
              ...item.el,
              disabled: true,
            };
          }
          return item;
        });
      }

      if (this.$route.meta.typeName === 'update') {
        const index = this.fieldList.findIndex((item) => item.value === 'contractNo');
        this.fieldList[index].el.disabled = true;
      }

      if (this.formData.data.projectId) {
        const { data } = await Api.coreApi({ projectId: this.formData.data.projectId }, 'employeeList');
        this.$set(
          this.listTypeInfoList,
          'employeeList',
          data.map((i) => {
            return { ...i, value: i.name };
          })
        );
      }
    },
    methods: {
      showAutoRenewTerm(val) {
        const newList = [
          {
            label: '续约时长',
            value: 'autoRenewTerm',
            type: 'slot',
            required: true,
          },
          {
            label: '',
            value: '',
          },
        ];
        this.$set(this, 'fieldList', val ? [...FIELD_LIST_DETAIL_MESSAGE, ...newList] : FIELD_LIST_DETAIL_MESSAGE);
        this.$nextTick(() => this.formData.ref.SettlementTerms.clearValidate());
      },
      handleEvent(ev, val) {
        switch (ev) {
          case 'isAutoRenew':
            this.showAutoRenewTerm(val);
            break;
          default:
            break;
        }
      },
      // 业务员输入时匹配
      async businessEmployeeSelect(queryString, cb) {
        const currentList = this.listTypeInfoList.employeeList?.length > 0 ? this.listTypeInfoList.employeeList : [];
        const results = queryString ? currentList.filter((i) => i.name.indexOf(queryString) !== -1) : currentList;
        cb(results);
      },
    },
  };
</script>
<style lang="scss" scoped>
  ::v-deep .el-input-group__append,
  ::v-deep .el-input-group__prepend {
    padding: 0 10px;
  }
</style>
