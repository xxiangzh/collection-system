<template>
  <div>
    <div class="operate-button">
      <el-tooltip content="请先选择物业项目" placement="top" :disabled="!!formData.data.projectId">
        <div class="el-button" style="padding: 0; border: 0">
          <el-button
            :disabled="$route.meta.typeName === 'detail' || !formData.data.projectId"
            type="primary"
            @click="dialogShow = true"
            >+ 添加子项</el-button
          >
        </div>
      </el-tooltip>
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
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { diffDate, numberToFixed, formatDecimal } from '@/utils/util';
  import { isNum } from '@/utils/validate';
  import { CALCULATE_WAY } from '../../constant/fields';
  import AddChild from './component/AddChild.vue';
  import Api from '../../service/api';

  export default {
    // 合同详细信息
    components: {
      AddChild,
    },
    props: {
      formData: {
        default: {},
      },
    },
    data() {
      return {
        dialogShow: false,
        selectArr: [],
        productList: {},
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
            label: '收费项目',
            prop: 'productId',
            render: (h, { $index, row, column }) => (
              <el-form-item
                prop={`items.${$index}.${column.property}`}
                rules={{ required: true, message: `请选择${column.label}` }}
              >
                <el-select
                  disabled={this.$route.meta.typeName === 'detail'}
                  type="text"
                  value={row[column.property]}
                  placeholder="请选择收费项目"
                  filterable={true}
                  clearable={true}
                  onInput={(val) => {
                    this.$set(row, column.property, val);
                  }}
                >
                  {Object.values(this.formData.listTypeInfoList.productList || []).map(({ label, value }) => {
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
            width: 170,
            prop: 'startDate',
            render: (h, { $index, row, column }) => (
              <el-form-item
                prop={`items.${$index}.${column.property}`}
                rules={{ required: true, message: `${column.label}不能为空` }}
              >
                <el-date-picker
                  style="width: 100%; padding-right: 0"
                  disabled={this.$route.meta.typeName === 'detail'}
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
            width: 170,
            prop: 'endDate',
            render: (h, { $index, row, column }) => (
              <el-form-item
                prop={`items.${$index}.${column.property}`}
                rules={{ required: true, message: `${column.label}不能为空` }}
              >
                <el-date-picker
                  style="width: 100%; padding-right: 0"
                  disabled={this.$route.meta.typeName === 'detail'}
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
                  value={row[column.property]}
                  disabled={this.$route.meta.typeName === 'detail'}
                  onChange={(val) => {
                    this.$set(row, column.property, val);
                    this.$set(row, 'totalPrice', '');
                    this.$set(row, 'usageOrArea', row.feeType !== 2 ? '' : row.buildArea ? row.buildArea : row.usageOrArea);
                  }}
                >
                  {CALCULATE_WAY.map((item) => (
                    <el-option label={item.label} value={item.value} />
                  ))}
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
            label: '单价',
            prop: 'price',
            width: 150,
            render: (h, { $index, row, column }) => {
              if (row.feeType === 1) this.$set(row, column.property, '');
              return row.feeType !== 1 ? (
                <el-form-item
                  prop={`items.${$index}.${column.property}`}
                  rules={{ required: true, message: `${column.label}不能为空` }}
                >
                  <el-input
                    disabled={this.$route.meta.typeName === 'detail'}
                    type="text"
                    value={row[column.property]}
                    onBlur={(e) =>
                      this.$set(
                        row,
                        column.property,
                        numberToFixed(
                          !e.target.value ? e.target.value : Number(e.target.value) === 0 ? 0 : parseFloat(e.target.value),
                          2
                        )
                      )
                    }
                    onInput={(val) => {
                      if ((isNum(val) && parseFloat(val) < 100000000) || val === '') {
                        this.$set(this.formData.data.items[$index], column.property, formatDecimal(val, 2, '+'));
                        this.calPrice(row, $index);
                      }
                    }}
                  />
                </el-form-item>
              ) : (
                <div>-</div>
              );
            },
            renderHeader: (h, { column }) => (
              <div>
                <span style="color: red">* </span>
                <span>{column.label}</span>
              </div>
            ),
          },
          {
            label: '用量/面积(m²)',
            prop: 'usageOrArea',
            width: 150,
            render: (h, { $index, row, column }) => {
              return row.feeType === 2 ? (
                <el-form-item
                  prop={`items.${$index}.${column.property}`}
                  rules={{ required: true, message: `${column.label}不能为空` }}
                >
                  <el-input
                    disabled={this.$route.meta.typeName === 'detail'}
                    value={row[column.property]}
                    onBlur={(e) =>
                      this.$set(
                        row,
                        column.property,
                        numberToFixed(
                          !e.target.value ? e.target.value : Number(e.target.value) === 0 ? 0 : parseFloat(e.target.value),
                          2
                        )
                      )
                    }
                    onInput={(val) => {
                      if ((isNum(val) && parseFloat(val) < 100000000) || val === '') {
                        this.$set(this.formData.data.items[$index], column.property, formatDecimal(val, 2, '+'));
                        this.calPrice(row, $index);
                      }
                    }}
                  />
                </el-form-item>
              ) : (
                <div>-</div>
              );
            },
            renderHeader: (h, { column }) => (
              <div>
                <span style="color: red">* </span>
                <span>{column.label}</span>
              </div>
            ),
          },
          {
            label: '金额',
            prop: 'totalPrice',
            render: (h, { $index, row, column }) => {
              if (row.feeType === 3) this.$set(row, column.property, '');
              return row.feeType !== 3 ? (
                <el-form-item
                  prop={`items.${$index}.${column.property}`}
                  rules={{ required: true, message: `${column.label}不能为空` }}
                >
                  <el-input
                    disabled={this.$route.meta.typeName === 'detail' || row.feeType === 2}
                    type="text"
                    value={row[column.property]}
                    onBlur={(e) =>
                      this.$set(
                        row,
                        column.property,
                        numberToFixed(
                          !e.target.value ? e.target.value : Number(e.target.value) === 0 ? 0 : parseFloat(e.target.value),
                          2
                        )
                      )
                    }
                    onInput={(val) => {
                      if ((isNum(val) && parseFloat(val) < 100000000) || val === '') {
                        this.$set(row, column.property, formatDecimal(val, 2, '+'));
                      }
                    }}
                  />
                </el-form-item>
              ) : (
                <div>-</div>
              );
            },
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
      handleAddChild(val) {
        if (!this.formData.data.items) this.$set(this.formData.data, 'items', []);
        this.$set(this.formData.data, 'items', [
          ...this.formData.data.items,
          ...val.map((i, index) => {
            return {
              ...i,
              feeType: 1,
              startDate: this.formData.data.startDate,
              endDate: this.formData.data.endDate,
              termStr: diffDate(this.formData.data.startDate, this.formData.data.endDate).str,
              uIndex: this.formData.data.items[this.formData.data.items.length - 1]
                ? this.formData.data.items[this.formData.data.items.length - 1].uIndex + index + 1
                : index,
            };
          }),
        ]);
      },
      async del() {
        const arr = this.formData.data.items.filter((item) => !new Set(this.selectArr.map((i) => i.uIndex)).has(item.uIndex));
        // await Api.baseApi(
        //   this.selectArr.map((item) => item.id),
        //   'deleteItemId'
        // );
        this.$set(this.formData.data, 'items', arr);
        this.$forceUpdate();
      },
      async calPrice(row, index) {
        const { feeType, price, usageOrArea } = row;
        if (feeType && price && usageOrArea) {
          const { data } = await Api.baseApi(
            {
              feeType,
              price,
              usageOrArea,
            },
            'calPrice'
          );
          this.$set(this.formData.data.items[index], 'totalPrice', numberToFixed(data, 2));
        } else {
          this.$set(this.formData.data.items[index], 'totalPrice', 0.0);
        }
      },
    },
    watch: {
      '$route.meta.typeName': {
        handler(val) {
          this.columns =
            val === 'detail'
              ? this.COLUMNS
              : [
                  {
                    type: 'selection',
                    selectable: () => (this.$route.meta.typeName === 'detail' ? false : true),
                  },
                  ...this.COLUMNS,
                ];
        },
      },
      'formData.data.projectId': {
        async handler(id) {
          const list = await this.getSelectData({
            apiName: 'productList',
            params: { projectId: id },
          });
          this.$set(this.formData.listTypeInfoList, 'productList', list);
        },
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
                selectable: () => (this.$route.meta.typeName === 'detail' ? false : true),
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
</style>
