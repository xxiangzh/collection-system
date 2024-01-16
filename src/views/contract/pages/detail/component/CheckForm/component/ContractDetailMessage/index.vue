<template>
  <div>
    <div class="operate-button">
      <el-tooltip content="请先选择物业项目" placement="top" :disabled="!!formData.data.projectId">
        <div class="el-button" style="padding: 0; border: 0">
          <el-button
            :disabled="
              $route.meta.typeName === 'detail' ||
              !formData.data.projectId ||
              ($route.meta.typeName === 'update' && !formData.data.isCreatePreview)
            "
            type="primary"
            icon="el-icon-plus"
            @click="dialogShow = true"
            >添加子项</el-button
          >
        </div>
      </el-tooltip>
      <!-- <el-button icon="el-icon-plus" :disabled="$route.meta.typeName === 'detail' || !formData.data.projectId" @click="dialogAddFeeShow = true"
        >添加收费项</el-button
      > -->
      <el-button :disabled="selectArr.length === 0" @click="del">删除</el-button>
    </div>
    <el-form :ref="formData.ref.ContractDetailMessage" :model="formData.data">
      <elm-table
        border
        :columns="columns"
        :data="formData.data.items"
        :highlight-current-row="true"
        @selection-change="(val) => (selectArr = val)"
        cell-class-name="noMarginBottom"
      />
    </el-form>
    <add-child
      v-if="dialogShow"
      v-model="dialogShow"
      @action="handleAddChild"
      :projectId="formData.data.projectId"
      :contractId="formData.data.contractId"
    />
    <dialog-form v-if="dialogAddFeeShow" v-model="dialogAddFeeShow" :form="formData.data" @action="handleAddFee" />
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { diffDate, multipliedByHundred } from '@/utils/util';
  import { CALCULATE_WAY } from '../../constant/fields';
  import CommonApi from '@/views/contract/service/api';
  import AddChild from './component/AddChild.vue';
  import DialogForm from './component/DialogForm.vue';

  export default {
    // 合同详细信息
    components: { AddChild, DialogForm },
    props: {
      formData: {
        default: {},
      },
    },
    data() {
      return {
        dialogShow: false,
        dialogAddFeeShow: false,
        selectArr: [],
        columns: [],
        COLUMNS: [
          {
            label: '序号',
            type: 'index',
            width: 50,
          },
          {
            label: '物业信息',
            prop: 'chargeObjectName',
            showOverflowTooltip: true,
          },
          {
            label: '收费项',
            prop: 'productId',
            render: (h, { $index, row, column }) => (
              <el-form-item
                prop={`items.${$index}.${column.property}`}
                rules={{ required: true, message: `请选择${column.label}` }}
              >
                <el-select
                  disabled={
                    this.$route.meta.typeName === 'detail' ||
                    (this.$route.meta.typeName === 'modify' && !row.isNewItem) ||
                    (this.$route.meta.typeName === 'update' && !this.formData.data.isCreatePreview)
                  }
                  type="text"
                  v-model={row[column.property]}
                  placeholder="请选择收费项目"
                  filterable={true}
                  onInput={(val) => this.productSelect(val, row, $index)}
                >
                  {Object.values(row.feeList || []).map(({ label, value }) => {
                    return <el-option key={value} label={label} value={value} />;
                  })}
                </el-select>
              </el-form-item>
            ),
            renderHeader: (h, { column }) => (
              <div>
                <span style="color: red">* </span>
                <span>{column.label}</span>
              </div>
            ),
          },
          {
            label: '起租日期',
            width: 190,
            prop: 'startDate',
            render: (h, { $index, row, column }) => (
              <el-form-item
                prop={`items.${$index}.${column.property}`}
                rules={{ required: true, message: `${column.label}不能为空` }}
              >
                <el-date-picker
                  style="width: 100%; padding-right: 0"
                  disabled={
                    this.$route.meta.typeName === 'detail' ||
                    (this.$route.meta.typeName === 'modify' && !row.isNewItem) ||
                    (this.$route.meta.typeName === 'update' && !this.formData.data.isCreatePreview)
                  }
                  value={row[column.property]}
                  type="date"
                  placeholder="请选择起租日期"
                  valueFormat="yyyy-MM-dd HH:mm:ss"
                  onInput={(val) => {
                    this.$set(row, column.property, val);
                    this.$set(row, 'termStr', val && row.endDate ? diffDate(val, row.endDate).str : '');
                  }}
                  picker-options={{
                    disabledDate: (time) => {
                      return (
                        time.getTime() < new Date(this.formData.data.startDate).getTime() ||
                        time.getTime() > new Date(this.formData.data.endDate).getTime() ||
                        (row.endDate && time.getTime() > new Date(row.endDate).getTime())
                      );
                    },
                  }}
                />
              </el-form-item>
            ),
            renderHeader: (h, { column }) => (
              <div>
                <span style="color: red">* </span>
                <span>{column.label}</span>
              </div>
            ),
          },
          {
            label: '到租日期',
            width: 190,
            prop: 'endDate',
            render: (h, { $index, row, column }) => (
              <el-form-item
                prop={`items.${$index}.${column.property}`}
                rules={{ required: true, message: `${column.label}不能为空` }}
              >
                <el-date-picker
                  style="width: 100%; padding-right: 0"
                  disabled={
                    this.$route.meta.typeName === 'detail' ||
                    (this.$route.meta.typeName === 'modify' && !row.isNewItem) ||
                    (this.$route.meta.typeName === 'update' && !this.formData.data.isCreatePreview)
                  }
                  value={row[column.property]}
                  type="date"
                  placeholder="请选择到租日期"
                  valueFormat="yyyy-MM-dd HH:mm:ss"
                  onInput={(val) => {
                    this.$set(row, column.property, val);
                    this.$set(row, 'termStr', val && row.startDate ? diffDate(row.startDate, val).str : '');
                  }}
                  picker-options={{
                    disabledDate: (time) => {
                      return (
                        time.getTime() < new Date(this.formData.data.startDate).getTime() ||
                        time.getTime() > new Date(this.formData.data.endDate).getTime() ||
                        (row.startDate && time.getTime() < new Date(row.startDate).getTime())
                      );
                    },
                  }}
                />
              </el-form-item>
            ),
            renderHeader: (h, { column }) => (
              <div>
                <span style="color: red">* </span>
                <span>{column.label}</span>
              </div>
            ),
          },
          {
            label: '租期',
            width: 100,
            prop: 'termStr',
          },
          {
            label: '计价方式',
            prop: 'feeType',
            width: 120,
            render: (h, { $index, row, column }) => (
              <el-form-item
                prop={`items.${$index}.${column.property}`}
                rules={{ required: true, message: `请选择${column.label}` }}
              >
                <el-select
                  v-model={row[column.property]}
                  disabled={
                    this.$route.meta.typeName === 'detail' ||
                    (this.$route.meta.typeName === 'modify' && !row.isNewItem) ||
                    row.feeList[this.formData.data.items[$index].productId]?.isEnergy ||
                    (this.$route.meta.typeName === 'update' && !this.formData.data.isCreatePreview)
                  }
                >
                  {CALCULATE_WAY.map((item) => {
                    // 补充阶梯
                    return (!row.isLadderPrice && item.value !== 5) || row.isLadderPrice ? (
                      <el-option label={item.label} value={item.value} />
                    ) : null;
                  })}
                </el-select>
              </el-form-item>
            ),
            renderHeader: (h, { column }) => (
              <div>
                <span style="color: red">* </span>
                <span>{column.label}</span>
              </div>
            ),
          },
          {
            label: '违约金比例',
            width: 100,
            prop: 'penalRate',
          },
          {
            label: '倍率',
            prop: 'magnification',
            render: (h, { $index, row, column }) => (
              <div>
                {row.feeList[this.formData.data.items[$index].productId]?.isEnergy || row.isEnergy ? (
                  row?.meters?.length > 0 ? (
                    <div>{row.meters.map((v) => v.magnification).join()}</div>
                  ) : (
                    <el-form-item
                      prop={`items.${$index}.${column.property}`}
                      rules={[
                        { required: true, trigger: 'blur', message: `${column.label}不能为空` },
                        {
                          validator: (rule, value, callback) => {
                            if (Number(value) < 1) {
                              callback(`${column.label}不能小于1`);
                            } else {
                              callback();
                            }
                          },
                          trigger: 'blur',
                        },
                      ]}
                    >
                      <el-input-number
                        disabled={
                          this.$route.meta.typeName === 'detail' ||
                          (this.$route.meta.typeName === 'modify' && !row.isNewItem) ||
                          (this.$route.meta.typeName === 'update' && !this.formData.data.isCreatePreview)
                        }
                        v-model={row[column.property]}
                        controls={false}
                        clearable={true}
                        precision={2}
                        style={{ width: '100%' }}
                        max={100000000}
                        min={0}
                      />
                    </el-form-item>
                  )
                ) : (
                  <div>-</div>
                )}
              </div>
            ),
            renderHeader: (h, { column }) => (
              <div>
                <span style="color: red">* </span>
                <span>{column.label}</span>
              </div>
            ),
          },
          {
            label: '金额',
            prop: 'price',
            render: (h, { $index, row, column }) => (
              <el-form-item
                prop={`items.${$index}.${column.property}`}
                rules={[
                  { required: true, trigger: 'blur', message: `${column.label}不能为空` },
                  {
                    validator: (rule, value, callback) => {
                      if (Number(value) === 0) {
                        callback('金额不能为0');
                      } else if (Number(value) < 0) {
                        callback('金额不能小于0');
                      } else {
                        callback();
                      }
                    },
                    trigger: 'blur',
                  },
                ]}
              >
                {row.feeType === 5 ? (
                  <el-input disabled v-model={row[column.property]} />
                ) : (
                  <el-input-number
                    disabled={
                      this.$route.meta.typeName === 'detail' ||
                      (this.$route.meta.typeName === 'modify' && !row.isNewItem) ||
                      row.feeList[this.formData.data.items[$index].productId]?.isEnergy ||
                      (this.$route.meta.typeName === 'update' && !this.formData.data.isCreatePreview)
                    }
                    v-model={row[column.property]}
                    onInput={() => {
                      const curValueArr = `${row[column.property]}`.split('.');
                      if (curValueArr[1]?.length > 10) {
                        this.$nextTick(() => {
                          this.$set(row, column.property, Number(`${curValueArr[0]}.${curValueArr[1].substring(0, 10)}`));
                        });
                      }
                    }}
                    controls={false}
                    clearable={true}
                    style={{ width: '100%' }}
                    max={100000000}
                  />
                )}
              </el-form-item>
            ),
            renderHeader: (h, { column }) => (
              <div>
                <span style="color: red">* </span>
                <span>{column.label}</span>
              </div>
            ),
          },
        ],
      };
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async handleAddChild(val) {
        if (!this.formData.data.items) this.$set(this.formData.data, 'items', []);
        this.$set(this.formData.data, 'items', [
          ...this.formData.data.items,
          ...(await Promise.all(
            val.map(async (i, index) => {
              const { startDate, endDate, items } = this.formData.data;
              return {
                ...i,
                feeType: 1,
                startDate,
                endDate,
                termStr: diffDate(startDate, endDate).str,
                uIndex: items[items.length - 1] ? items[items.length - 1].uIndex + index + 1 : index,
                feeList: await this.getFeeList({
                  chargeObjectId: i.chargeObjectId,
                  chargeObjectType: i.chargeObjectType,
                  index,
                }),
                isNewItem: true,
              };
            })
          )),
        ]);
      },
      async del() {
        const arr = this.formData.data.items.filter((item) => !new Set(this.selectArr.map((i) => i.uIndex)).has(item.uIndex));
        this.$set(this.formData.data, 'items', arr);
        this.$forceUpdate();
      },
      async handleAddFee() {
        this.$set(
          this.formData.data,
          'items',
          await Promise.all(
            this.formData.data.items.map(async (i, index) => {
              return {
                ...i,
                feeList: await this.getFeeList({
                  chargeObjectId: i.chargeObjectId,
                  chargeObjectType: i.chargeObjectType,
                  index,
                }),
              };
            })
          )
        );
      },
      async getFeeList(chargeOBJ) {
        const productList = await this.getSelectData({
          apiName: 'multiProductList',
          params: {
            projectId: this.formData.data.projectId,
            excludeRelatedChargeObjects: [chargeOBJ],
          },
          keepRest: true,
        });
        return productList;
      },
      async productSelect(val, row, $index) {
        const { penaltyRatio, isEnergy, isLadderPrice, ladderPrice, priceString } = row.feeList[val];
        this.$set(row, 'penalRate', `${multipliedByHundred(penaltyRatio)}%`);
        this.$set(row, 'price', priceString);
        this.$set(row, 'ladderPrice', ladderPrice);
        this.$set(row, 'isLadderPrice', isLadderPrice);
        this.$set(row, 'feeType', isEnergy ? (isLadderPrice ? 5 : 4) : 1); // 补充阶梯
        if (isEnergy) {
          const { data } = await CommonApi.baseApi(
            {
              chargeObjectId: row.chargeObjectId,
              chargeObjectType: row.chargeObjectType,
              productId: val,
              projectId: this.formData.data.projectId,
            },
            'feeProductDetail'
          );
          this.$set(row, 'meters', data.meters);
          this.$set(
            row,
            'magnification',
            data?.meters
              ? data.meters?.length === 0
                ? row.magnification
                  ? row.magnification
                  : 1
                : ''
              : row.magnification
              ? row.magnification
              : 1
          );
        } else {
          this.$set(row, 'magnification', '');
        }
        this.formData.ref.ContractDetailMessage.validate(`items.${$index}.price`);
      },
    },
    async mounted() {
      this.$set(this.formData.ref, 'ContractDetailMessage', this.$refs[this.formData.ref.ContractDetailMessage]);
      this.columns =
        this.$route.meta.typeName === 'detail'
          ? this.COLUMNS
          : [
              {
                type: 'selection',
                selectable: (row) =>
                  this.$route.meta.typeName === 'detail' ||
                  (this.$route.meta.typeName === 'modify' && !row.isNewItem) ||
                  (this.$route.meta.typeName === 'update' && !this.formData.data.isCreatePreview)
                    ? false
                    : true,
              },
              ...this.COLUMNS,
            ];
    },
  };
</script>
<style lang="scss" scoped>
  ::v-deep .noMarginBottom .cell {
    .el-form-item {
      margin-bottom: 0;
    }
    .el-form-item.is-error {
      margin-bottom: 18px;
    }
  }
  ::v-deep .el-select.el-select--small {
    width: auto;
  }
</style>
