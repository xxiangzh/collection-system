<template>
  <el-dialog
    :title="dialogTitle"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog form-dialog"
    :visible.sync="dialogVisible"
    :width="!isSubMeter ? '450px' : '1000px'"
  >
    <ApproveAlert code="HOUSE_METER_READING_UPDATE"></ApproveAlert>
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="110px"
      @handleClick="handleClick"
      @handleEvent="handleEvent"
      v-loading="isLoading"
      :validate-on-rule-change="false"
      :disabled="disabled"
    >
      <template v-slot:form-meterList>
        <elm-table
          border
          :columns="meterListColumns"
          :data="form.meterList"
          max-height="336"
          show-summary
          :summary-method="(param) => getSummaries(param, ['amount', 'receivableAmount'])"
        />
      </template>
    </elm-form>
    <span slot="footer" v-if="!disabled">
      <el-button type="primary" @click="handleClick('save')" :disabled="isLoading" v-preventReClick>确定</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { RULES, FIELD_LIST } from '../constant/fields.jsx';
  import { getSummaries, deepClone, formatObj } from '@/utils/util';
  import { Precision } from '@/enums/commonEnum';
  import {
    calProductAmount,
    getPriorPeriodReading,
    sendThis,
    isOverCost,
    getSubMeterList,
    getHouseSubMeterList,
  } from '../service/interactors';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      const currentPeriodReading = (rule, value, callback) => {
        if (value < this.form.priorPeriodReading) {
          callback(new Error('本期读数要大于上期读数!'));
        } else {
          callback();
        }
      };
      return {
        isLoading: false,
        dialogVisible: true,
        listTypeInfo: {
          buildingsList: [],
          feeList: [],
          spaceList: [],
          customerList: [],
          objTypeList: [
            { label: '公区', value: 'PUBLICAREA' },
            { label: '房屋', value: 'HOUSE' },
          ],
        },
        form: {
          projectName: '',
          buildingId: '',
          spaceId: '',
          productId: '',
          priorPeriodReading: undefined,
          currentPeriodReading: undefined,
          amount: undefined,
          receivableAmount: undefined,
          currentPeriodUsage: undefined,
          readingStatus: '4',
          meterList: [],
          customerId: '',
          objType: 'HOUSE',
        },
        formData: {
          ref: null,
          rules: {
            ...RULES,
            currentPeriodReading: [{ validator: currentPeriodReading, trigger: 'blur' }],
          },
          btnList: [],
          fieldList: [],
        },
        meterListColumns: [
          {
            label: '仪表名称',
            prop: 'subMeterName',
            showOverflowTooltip: true,
          },
          {
            label: '仪表号',
            prop: 'subMeterNo',
            showOverflowTooltip: true,
          },
          {
            label: '上期读数',
            prop: 'priorPeriodReading',
            showOverflowTooltip: true,
          },
          {
            label: '本期读数',
            prop: 'currentPeriodReading',
            showOverflowTooltip: true,
            render: (h, { $index, row, column }) => (
              <el-form-item prop={`meterList.${$index}.${column.property}`}>
                <el-input-number
                  v-model={row[column.property]}
                  controls={false}
                  clearable={true}
                  precision={Precision.Reading}
                  style={{ width: '100%' }}
                  min={row[column.property] || row[column.property] === 0 ? Number(row.priorPeriodReading) : -Infinity}
                  onBlur={async () => {
                    if (row[column.property]) {
                      row.currentPeriodUsage = this.Big(row.currentPeriodReading)
                        .minus(row.priorPeriodReading)
                        .times(row.magnification ?? 1)
                        .toNumber();
                      this.$set(this.form.meterList[$index], 'amount', await calProductAmount({ ...this.form, ...row }));
                    } else {
                      row.currentPeriodUsage = '';
                      row.amount = '';
                    }
                    row.receivableAmount = row.amount;
                  }}
                />
              </el-form-item>
            ),
          },
          {
            label: '用量',
            prop: 'currentPeriodUsage',
            showOverflowTooltip: true,
          },
          {
            label: '金额',
            prop: 'amount',
            showOverflowTooltip: true,
          },
          {
            label: '应收金额',
            prop: 'receivableAmount',
            showOverflowTooltip: true,
          },
        ],
      };
    },
    computed: {
      dialogTitle() {
        return this.updateRow.type === 'create' ? '新建抄表' : '抄表读数修改';
      },
      isSubMeter() {
        // 是否分表
        return this.form.meterList.length > 0;
      },
      disabled() {
        return this.updateRow?.detail;
      },
    },
    async created() {
      this.isLoading = true;
      sendThis(this);
      const disabledArr = ['objType', 'buildingId', 'spaceId', 'productId', 'receivableMonth', 'customerId'];
      this.formData.fieldList =
        this.form.source !== 'import'
          ? [
              ...FIELD_LIST.map((item) => {
                return this.updateRow.type === 'create' && disabledArr.includes(item.value)
                  ? {
                      ...item,
                      el: {
                        ...item.el,
                        disabled: false,
                      },
                    }
                  : item;
              }),
              {
                label: '用量',
                value: 'currentPeriodUsage',
                type: 'inputNumber',
                show: false,
                el: {
                  precision: Precision.Reading,
                  controls: false,
                  min: 0,
                  disabled: true,
                },
              },
              {
                label: '金额',
                value: 'amount',
                type: 'inputNumber',
                show: false,
                el: {
                  precision: 2,
                  controls: false,
                  min: 0,
                  disabled: true,
                },
              },
              {
                label: '应收金额',
                value: 'receivableAmount',
                type: 'inputNumber',
                show: false,
                el: {
                  precision: 2,
                  controls: false,
                  min: 0,
                  disabled: true,
                },
              },
            ]
          : FIELD_LIST;
      const btnArr = this.$store.state.menu?.buttonData?.[this.$router.currentRoute.path]?.button || [];
      if (this.updateRow.type === 'create' && !btnArr.includes('PAGE_UPDATE_PRIOR_PERIOD_READING')) {
        this.$findItem(this.formData.fieldList, 'priorPeriodReading').el.disabled = true;
      }
      this.form.objType =
        this.updateRow.type === 'create'
          ? this.form.objType
          : this.updateRow.publicArea
          ? this.updateRow.chargeObjectType
          : 'HOUSE';
      await this.handleEvent('objType', this.form.objType);
      this.form = { ...this.form, ...this.updateRow };
      if (this.form.buildingId) await this.getSpaceList({ buildingId: this.form.buildingId });
      if (
        (this.form.buildingId && this.form.chargeObjectId && this.form.chargeObjectType) ||
        (this.updateRow.publicArea && this.form.chargeObjectId && this.form.chargeObjectType)
      ) {
        this.form.spaceId = `${this.form.chargeObjectId}${this.form.chargeObjectType}`;
        this.getCustomers(this.listTypeInfo.spaceList[this.form.spaceId]?.customers);
        if (this.form.customerId && this.form.customerType) {
          await this.getFeeList();
        }
      }
      await this.handleEvent('receivableMonth');
      this.isLoading = false;
    },
    methods: {
      ...mapActions('updates', ['updateData']),
      ...mapActions('saves', ['saveData']),
      ...mapActions('selects', ['getSelectData']),
      getSummaries,

      async getFeeList() {
        this.listTypeInfo.feeList = await this.getSelectData({
          apiName: 'relationRoomFeeList',
          params: {
            projectId: this.form.projectId || this.updateRow.projectId,
            buildingId: this.form.buildingId,
            customerId: this.form.customerId,
            customerType: this.form.customerType,
            roomNo: this.listTypeInfo.spaceList[this.form.spaceId]?.name,
          },
          alias: { label: 'name', value: 'id' },
          keepRest: true,
        });
      },
      async getBuildingsList() {
        this.listTypeInfo.buildingsList = await this.getSelectData({
          apiName: 'buildingsList',
          params: { projectId: this.form.projectId || this.updateRow.projectId },
          keepRest: true,
        });
      },
      async getSpaceList(obj) {
        this.listTypeInfo.spaceList = await this.getSelectData({
          apiName: 'spaceList',
          params: {
            projectId: this.form.projectId || this.updateRow.projectId,
            isIncludeDisabled: false,
            isIncludeDisabledCustomer: true,
            ...obj,
          },
          alias: { label: 'fullName', value: ['sourceId', 'type'] },
          keepRest: true,
        });
      },
      getCustomers(list) {
        this.listTypeInfo.customerList = formatObj(list, { label: 'name', value: 'id' }, true);
      },
      // 批量重置字段
      resetFieldItems(items) {
        items.forEach((i) => {
          const obj = this.formData.ref.fields.find((f) => f.prop === i);
          obj ? obj?.resetField() : (this.form[i] = '');
        });
      },

      async handleEvent(ev, val) {
        switch (ev) {
          case 'objType':
            if (val === 'HOUSE') {
              await this.getBuildingsList();
            } else if (val === 'PUBLICAREA') {
              await this.getSpaceList({ type: val });
              this.listTypeInfo.buildingsList = [];
            }
            this.formData.fieldList.forEach((item) => {
              if (item.value === 'buildingId') item.show = val === 'HOUSE';
              if (item.value === 'spaceId') item.label = val === 'HOUSE' ? '房间号' : val === 'PUBLICAREA' ? '公区名称' : '';
            });
            this.resetFieldItems([
              'buildingId',
              'spaceId',
              'chargeObjectId',
              'chargeObjectType',
              'customerId',
              'customerType',
              'productId',
            ]);
            this.form.priorPeriodReading = undefined;
            this.form.currentPeriodReading = undefined;
            this.form.amount = undefined;
            this.form.receivableAmount = undefined;
            this.listTypeInfo.customerList = [];
            this.listTypeInfo.feeList = [];
            break;
          case 'buildingId':
          case 'spaceId':
          case 'customerId':
          case 'productId':
          case 'receivableMonth':
            switch (ev) {
              case 'buildingId':
                this.resetFieldItems([
                  'spaceId',
                  'chargeObjectId',
                  'chargeObjectType',
                  'customerId',
                  'customerType',
                  'productId',
                ]);
                this.getSpaceList({ buildingId: this.form.buildingId });
                this.listTypeInfo.customerList = [];
                this.listTypeInfo.feeList = [];
                break;
              case 'spaceId':
                this.resetFieldItems(['customerId', 'customerType', 'productId']);
                this.form.chargeObjectType = this.listTypeInfo.spaceList[val]?.type;
                this.form.chargeObjectId = this.listTypeInfo.spaceList[val]?.sourceId;
                this.getCustomers(this.listTypeInfo.spaceList[val]?.customers);
                this.listTypeInfo.feeList = [];
                break;
              case 'customerId':
                this.resetFieldItems(['productId']);
                this.form.customerType = this.listTypeInfo.customerList[val]?.type;
                this.getFeeList();
                break;
              case 'productId':
                this.form.costWarnThreshold = this.listTypeInfo.feeList[val]?.costWarnThreshold;
                this.form.magnification = this.listTypeInfo.feeList[val]?.magnification;
                break;
              default:
                break;
            }
            if (this.form.source !== 'import') {
              const meterList =
                this.updateRow.type === 'create'
                  ? await getHouseSubMeterList({
                      ...this.form,
                      meterType: this.listTypeInfo.feeList[this.form.productId]?.meterType,
                    })
                  : await getSubMeterList(this.form);
              this.form.meterList = await Promise.all(
                meterList.map(async (i) => {
                  // 新建时，田丁能耗那里抄表有记录会把读数返回，然后显示返回的本期读数和用量
                  const hasReading = i.currentPeriodReading > 0 && i.currentPeriodUsage > 0;
                  const amount =
                    this.updateRow.type === 'create' && !hasReading ? undefined : await calProductAmount({ ...this.form, ...i });
                  return {
                    ...i,
                    currentPeriodReading: this.updateRow.type === 'create' && !hasReading ? undefined : i.currentPeriodReading,
                    amount,
                    receivableAmount: amount,
                  };
                })
              );
            }
            // 根据是否有分表，展示对应内容
            this.formData.fieldList.forEach((item) => {
              if (
                ['priorPeriodReading', 'currentPeriodReading', 'currentPeriodUsage', 'amount', 'receivableAmount'].includes(
                  item.value
                )
              ) {
                item.show = !this.isSubMeter;
              }
              if (['meterList'].includes(item.value)) {
                item.show = this.isSubMeter;
              }
            });
            // 分表为1或者无分表的情况
            if (!this.isSubMeter) {
              this.form.priorPeriodReading = await getPriorPeriodReading({
                ...this.form,
                readingStatus: '4',
              });
              if (this.form.priorPeriodReading === undefined) {
                this.form.currentPeriodReading = undefined;
                this.form.amount = undefined;
                this.form.receivableAmount = undefined;
              }
            }
            break;
          case 'priorPeriodReading':
          case 'currentPeriodReading':
            // 计算金额
            this.form.currentPeriodUsage = this.Big(this.form.currentPeriodReading)
              .minus(this.form.priorPeriodReading)
              .times(this.form.magnification ?? 1)
              .toNumber();
            this.form.amount = await calProductAmount(this.form);
            this.form.receivableAmount = this.form.amount;
            break;
          default:
            break;
        }
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                const filterMeterList = this.form.meterList.filter((i) => i.currentPeriodReading || i.currentPeriodReading === 0);
                if (this.isSubMeter && filterMeterList.length === 0) {
                  this.$message.error('至少输入一个分表本期读数');
                  return;
                }
                const noMeterListForm = deepClone(this.form);
                delete noMeterListForm.meterList;
                const paramsList = this.isSubMeter
                  ? filterMeterList.map((i) => ({
                      ...noMeterListForm,
                      ...i,
                    }))
                  : [
                      {
                        ...this.form,
                        receivableAmount: null,
                      },
                    ];
                const { costWarnThreshold, priorPeriodReading, currentPeriodReading, magnification } = this.form;
                const overCostNum =
                  !this.isSubMeter &&
                  this.Big(currentPeriodReading).minus(priorPeriodReading).minus(costWarnThreshold).toNumber();
                if (this.form.source === 'import') {
                  this.form.currentPeriodUsage = this.Big(currentPeriodReading)
                    .minus(priorPeriodReading)
                    .times(magnification)
                    .toNumber();
                  isOverCost(overCostNum, costWarnThreshold, () => this.$emit('save', this.form));
                } else {
                  switch (this.updateRow.type) {
                    case 'create':
                      isOverCost(
                        overCostNum,
                        costWarnThreshold,
                        () => this.saveData({ params: { dataItemList: paramsList } }),
                        !this.isSubMeter
                      );
                      break;
                    case 'edit':
                      isOverCost(
                        overCostNum,
                        costWarnThreshold,
                        () =>
                          this.updateData({
                            params: { dataItemList: paramsList },
                            configParams: {
                              approveCode: 'HOUSE_METER_READING_UPDATE',
                            },
                          }),
                        !this.isSubMeter
                      );
                      break;
                    default:
                      break;
                  }
                }
              }
            });
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
