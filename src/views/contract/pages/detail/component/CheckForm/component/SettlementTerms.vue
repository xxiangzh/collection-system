<template>
  <div>
    <elm-form
      className="spaceBetween"
      :ref-obj.sync="formData.ref.SettlementTerms"
      :data="formData.data"
      :field-list="fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfoList"
      inline
      label-width="140px"
      label-position="top"
    >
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
    </elm-form>
  </div>
</template>

<script lang="jsx">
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
        fieldList: FIELD_LIST_DETAIL_MESSAGE,
        listTypeInfoList: {
          autoRenewList: [
            { label: '是', value: true },
            { label: '否', value: false },
          ],
        },
      };
    },
    watch: {
      'formData.data.projectId': {
        async handler(id) {
          if (id) {
            const PromiseEmployeeData = Api.coreApi({ id }, 'employeeList');
            const PromisePartaDetailsData = Api.coreApi({ id }, 'partaDetails');
            const employeeData = await PromiseEmployeeData;
            const partaDetailsData = await PromisePartaDetailsData;
            this.listTypeInfoList.employeeList = employeeData.data;
            this.$set(this.formData, 'data', {
              ...this.formData.data,
              partaCompanyId: partaDetailsData.data.parentId,
              partaCompanyName: partaDetailsData.data.parentName,
            });
          } else {
            this.listTypeInfoList.employeeList = [];
            this.$set(this.formData, 'data', {
              ...this.formData.data,
              partaCompanyId: '',
              partaCompanyName: '',
              businessEmployeeId: '',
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
      this.$set(this.formData.rules, 'rentDateMonth', [
        {
          validator: (rule, value, callback) => {
            !this.formData.data.rentDateMonth || !this.formData.data.rentDateDay
              ? callback(new Error('请输入交租日期'))
              : callback();
          },
          required: true,
          trigger: 'blur',
        },
      ]);
      if (!this.$route.params.id) {
        const activeStrArr = this.$route.meta.activeMenu.split('/');
        const { data } = await Api.baseApi({}, `get-${activeStrArr[activeStrArr.length - 1]}-no`);
        this.$set(this.formData.data, 'no', data);
      }

      // 详情时禁止更改
      if (this.$route.meta.typeName === 'detail') {
        this.fieldList = deepClone(this.fieldList).map((item) => {
          return {
            ...item,
            el: { ...item.el, disabled: true },
          };
        });
      }
    },
  };
</script>
