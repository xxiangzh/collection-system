<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog scroll-dialog form-dialog"
    :visible.sync="dialogVisible"
    width="900px"
    @close="handleClick('cancel')"
    top="40px"
  >
    <ApproveAlert :code="'UPDATE_PRODUCT'"></ApproveAlert>
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      @handleClick="handleClick"
      @handleEvent="handleEvent"
      label-width="165px"
      class="form-col-2"
      :disabled="disabled"
    >
      <template v-slot:form-isInvoice>
        <el-radio v-for="(i, index) in listTypeInfo.orList" :key="index" v-model="form.isInvoice" :label="i.value" disabled>{{
          i.label
        }}</el-radio>
      </template>
      <template
        v-for="{ key, slotName } in ['isCollection', 'isAdjust', 'isLadderPrice', 'isShowSettledBill', 'priceAutoAdjust'].map(
          (i) => {
            return { key: i, slotName: `form-${i}` };
          }
        )"
        #[slotName]
      >
        <div :key="key">
          <template v-if="getItemFromList(key).slotType === 'input'">
            <el-input
              :key="key"
              v-model="form[key]"
              v-inputLimit="getItemFromList(key).el['v-inputLimit']"
              v-bind="getItemFromList(key).el"
            >
              <template v-if="getItemFromList(key).el.append" slot="append">{{ getItemFromList(key).el.append }}</template>
            </el-input>
          </template>
          <template v-else>
            <el-radio v-for="(i, index) in listTypeInfo.orList" :key="index" v-model="form[key]" :label="i.value">{{
              i.label
            }}</el-radio>
          </template>
        </div>
      </template>
      <template v-slot:form-penaltyRatio>
        <div class="percent-input">
          <el-input-number
            v-model="form.penaltyRatio"
            placeholder="请输入违约金比例"
            :controls="false"
            :clearable="true"
            :style="{ width: '240px' }"
            :precision="2"
            :min="0"
            :max="100"
          />
          <div class="percent-input-num">%</div>
        </div>
      </template>
      <template v-slot:form-isEnabled>
        <el-radio v-for="(i, index) in listTypeInfo.orList" :key="index" v-model="form.isEnabled" :label="i.value">{{
          i.label
        }}</el-radio>
      </template>
      <template v-slot:form-isEnergy>
        <el-radio
          v-for="(i, index) in listTypeInfo.orList"
          :key="index"
          v-model="form.isEnergy"
          @change="changeIsEnergy"
          :label="i.value"
          >{{ i.label }}</el-radio
        >
      </template>
      <template v-slot:form-costWarnThreshold>
        <div style="display: flex">
          <el-input-number
            v-model="form.costWarnThreshold"
            placeholder="请输入预警用量"
            :controls="false"
            :clearable="true"
            :style="{ width: '195px' }"
            :precision="0"
            :min="0"
          />
          <div style="margin-left: 10px">度/吨</div>
        </div>
      </template>
    </elm-form>
    <div :style="{ padding: '0 30px' }" v-if="isLadderShow"
      ><ladder v-model="form.ladderPrice" ref="ladder" @getPrices="(val) => (form.ladderPriceNum = val)" :disabled="disabled"
    /></div>
    <span slot="footer" class="flex-center" v-if="!disabled">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick>提 交</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { OR } from '@/enums/commonEnum';
  import { deepClone, multipliedByHundred } from '@/utils/util';
  import { RULES, FIELD_LIST } from '../constant/childFields.js';
  import { saveChild } from '../service/interactors.js';
  import { feesRulesListTranslators } from '../service/translators.js';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    computed: {
      dialogTitle() {
        if (this.updateRow?.detail) return '查看收费项';
        return this.updateRow?.isEdit ? '修改收费项' : `新建收费项`;
      },
      isLadderShow() {
        // return this.formData.fieldList[12].show && this.form.isLadderPrice;
        return this.getItemFromList('isLadderPrice').show && this.form.isLadderPrice;
      },
      disabled() {
        return this.updateRow?.detail;
      },
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          feesRulesList: [],
          taxRateList: [],
          taxCodeList: [],
          unitList: [],
          orList: OR,
          fromProductList: [],
          meterTypeList: [],
          fromUsagePrecisionList: [],
          moneyUnitList: [],
          isAllMonthList: [
            { label: '全部月份', value: true },
            { label: '指定月份', value: false },
          ],
          monthList: [],
        },
        form: {
          categoryId: '',
          code: '',
          description: '',
          feeRuleId: '',
          isCollection: false,
          isInvoice: false,
          isLadderPrice: false,
          isAdjust: false,
          ladderPrice: [],
          ladderPriceNum: '',
          name: '',
          penaltyRatio: undefined,
          price: undefined,
          projectId: '',
          projectName: '',
          taxCode: '',
          taxRate: '',
          smallTaxRate: '',
          unit: '',
          isEnabled: true,
          isEnergy: true,
          fromProductId: '',
          fromCalculateRatio: 1,
          meterType: '',
          isShowSettledBill: true,
          fromUsagePrecision: '',
          moneyUnit: '0',
          priceAutoAdjust: 0,
          isAllMonth: true,
          generateFeeMonthList: [],
        },
        formData: {
          ref: 'form',
          rules: RULES,
          fieldList: FIELD_LIST,
        },
      };
    },
    async created() {
      const { projectId, projectName } = await useProject();
      await this.getList();
      this.isEnergyShowField(this.updateRow?.isEdit ? this.updateRow.isEnergy : this.form.isEnergy);
      this.form = deepClone({
        ...this.form,
        ...this.updateRow,
        taxRate: this.updateRow.taxRate && Number(this.updateRow.taxRate).toFixed(2),
        smallTaxRate: this.updateRow.smallTaxRate && Number(this.updateRow.smallTaxRate).toFixed(2),
        feeRuleId: this.updateRow.feeRuleId / 1 ? this.updateRow.feeRuleId : '',
        ladderPrice: this.updateRow.isLadderPrice ? this.updateRow.ladderPrice : [],
        ladderPriceNum: this.updateRow.isLadderPrice ? this.updateRow.ladderPriceNum : '',
        price: this.updateRow.isLadderPrice ? undefined : this.updateRow.price,
      });
      this.feeToggleStatus(this.form.feeRuleId);
      this.form.penaltyRatio = `${this.form.penaltyRatio}` ? multipliedByHundred(this.form.penaltyRatio) : undefined;
      if (!this.form.isInvoice) {
        this.form.taxRate = '';
        this.form.smallTaxRate = '';
      }
      this.form = { ...this.form, projectId, projectName };
      this.getFeeRulesList();
      this.invoiceToggleStatus(this.form.isInvoice);
      this.showMonthList();
      this.getItemFromList('code').el.disabled = this.updateRow?.isEdit;
    },
    watch: {
      isLadderShow: {
        handler(val) {
          this.ladderToggleStatus(val);
        },
        immediate: true,
      },
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async getList() {
        for (let i = 1; i < 13; i++) {
          this.listTypeInfo.monthList.push({ label: `${i}月`, value: i });
        }
        const [fromProductList, unitList, taxRateList, taxCodeList, meterTypeList, fromUsagePrecisionList, moneyUnitList] =
          await Promise.all([
            this.getSelectData({
              apiName: 'normalProductList',
              params: { projectId: useProject().projectId, isEnergy: 1, feeRuleId: 4 },
            }),
            useDictionary('CSTUT'),
            useDictionary('TAXPOINT'),
            useDictionary('TAXCODE'),
            useDictionary('METTP'),
            useDictionary('PRECISION'),
            useDictionary('MONEYUNIT'),
          ]);
        this.listTypeInfo.fromProductList = Object.values(fromProductList).filter((i) => i.value !== this.updateRow.productId);
        this.listTypeInfo.taxCodeList = Object.values(taxCodeList).map((i) => ({ ...i, label: `${i.label}(${i.value})` }));
        this.listTypeInfo = { ...this.listTypeInfo, unitList, taxRateList, meterTypeList, fromUsagePrecisionList, moneyUnitList };
      },
      /**
       * @handleEvent 处理表单change事件
       * @handleClick 处理表单点击事件
       */
      handleEvent(ev, value) {
        switch (ev) {
          case 'feeRule':
            this.feeToggleStatus(value);
            break;
          case 'price':
            const curValueArr = `${this.form[ev]}`.split('.');
            if (curValueArr[1]?.length > 10) {
              this.$nextTick(() => {
                this.form[ev] = Number(`${curValueArr[0]}.${curValueArr[1].substring(0, 10)}`);
              });
            }
            break;
          case 'isAllMonth':
            this.getItemFromList('generateFeeMonthList').show = !value;
            this.form.generateFeeMonthList = value ? this.listTypeInfo.monthList.map((i) => i.value) : [];
            break;
          case 'generateFeeMonthList':
            this.form.generateFeeMonthList = value.sort((a, b) => a - b);
            break;
          default:
            break;
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            await this.formData.ref.validate();
            this.$refs.ladder ? await this.$refs.ladder.validate() : '';
            // 如果从数据校验来的，productId对得上就补充状态接口
            if (this.$route.params?.errorProductId === this.form.productId) {
              this.form.fromPage = 'check';
            }
            await saveChild({
              ...this.form,
              penaltyRatio: this.Big(this.form.penaltyRatio).div(100).toNumber(),
            });
            this.$emit('input', false);
            this.$store.dispatch(`statistics/getStatisticData`);
            break;
          case 'cancel':
            this.formData.ref.resetFields();
            this.$nextTick(() => {
              this.$refs.ladder ? this.$refs.ladder.resetFields() : '';
            });
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },

      /**
       * @feeToggleStatus 按走表计费方式切换状态
       * @invoiceToggleStatus 是否开具发票切换状态
       * @ladderToggleStatus 计费单价状态
       * @val 值
       */
      feeToggleStatus(val) {
        // 走表才显示阶梯计价
        this.getItemFromList('isLadderPrice').show = val === 4 || val === 8;
        this.getItemFromList('fromCalculateRatio').show = val === 8;
        this.getItemFromList('fromProductId').show = val === 8;
        this.getItemFromList('priceAutoAdjust').show = val === 1;
        this.isFromUsagePrecisionShow();
        this.form.isLadderPrice = val === 4 || val === 8 ? this.form.isLadderPrice : false;
        this.form.fromProductId = !this.updateRow?.isEdit
          ? ''
          : this.updateRow.fromProductId / 1
          ? this.updateRow.fromProductId
          : '';
        this.form.fromCalculateRatio =
          val === 8
            ? !this.updateRow?.isEdit
              ? 1
              : this.form.fromCalculateRatio === 1
              ? 1
              : this.updateRow.fromCalculateRatio
            : 1;
        this.form.priceAutoAdjust = this.updateRow?.isEdit ? this.form.priceAutoAdjust : 0;
        this.showMonthList();
      },

      // 通过value查询数组对象中的指定对象
      getItemFromList(value) {
        return this.formData.fieldList.find((item) => item.value === value);
      },
      async invoiceToggleStatus(val) {
        const arr = ['isInvoice', 'taxCode', 'taxRate', 'smallTaxRate', 'unit'];
        this.formData.fieldList.forEach((i) => {
          if (arr.includes(i.value)) {
            if (i.value === 'unit') {
              // 用量单位不必填不传值
              i.el.disabled = !val;
              i.required = false;
            } else {
              // isInvoice taxCode taxRate smallTaxRate 直接显示不可编辑
              i.el.disabled = true;
              i.required = false;
            }
          }
        });
        this.$nextTick(() => {
          this.formData.ref.clearValidate();
        });
      },
      ladderToggleStatus(val) {
        // this.formData.fieldList[13].show = !val;
        // this.formData.fieldList[14].show = val;
        this.getItemFromList('price').show = !val;
        this.getItemFromList('ladderPriceNum').show = val;
      },
      async getFeeRulesList() {
        this.listTypeInfo.feesRulesList = feesRulesListTranslators(
          await this.getSelectData({ apiName: 'feeRulesList', keepRest: true }),
          this.form.isEnergy
        );
      },
      async changeIsEnergy(val) {
        await this.getFeeRulesList();
        this.isEnergyShowField(val);
        this.form.feeRuleId = '';
        this.form.isLadderPrice = false;
        this.feeToggleStatus(this.form.feeRuleId);
      },
      // 根据isEnergy来显示对应表单
      isEnergyShowField(val) {
        const showList = ['costWarnThreshold', 'meterType'];
        showList.forEach((item) => {
          this.form[item] = undefined;
          this.getItemFromList(item).show = val;
        });
        this.isFromUsagePrecisionShow();
      },
      // 判断是否显示计量精度，关联仪表为是或者收费计算方式为按数据来源则显示
      isFromUsagePrecisionShow() {
        // 2307里程碑：计量精度，由关联仪表收费项配置计量精度，变更为全部收费项显示计量精度，取消默认值
        // this.form.fromUsagePrecision = this.updateRow?.isEdit
        //   ? this.form.fromUsagePrecision
        //   : Object.values(this.listTypeInfo.fromUsagePrecisionList)[0].value;
        // this.getItemFromList('fromUsagePrecision').show = this.form.isEnergy || this.form.feeRuleId === 8;
        this.getItemFromList('fromUsagePrecision').show = true;
      },
      showMonthList() {
        // 指定月份显示重置，避免样式重叠
        this.getItemFromList('generateFeeMonthList').show = false;
        this.$nextTick(() => {
          this.getItemFromList('generateFeeMonthList').show = !this.form.isAllMonth;
        });
      },
    },
  };
</script>

<style lang="scss" scoped>
  ::v-deep .el-textarea__inner {
    min-height: 150px !important;
    // height: 200px;
    padding-bottom: 26px;
  }
  .percent-input {
    display: flex;
    justify-self: start;
    &-num {
      padding: 0 10px;
      margin-left: -40px;
      z-index: 100;
    }
  }
</style>
