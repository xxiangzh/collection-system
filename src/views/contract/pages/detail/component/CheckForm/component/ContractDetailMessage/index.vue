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
      <el-button :disabled="$route.meta.typeName === 'detail' || !formData.data.projectId" @click="dialogAddFeeShow = true"
        >+ 添加收费项</el-button
      >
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
                  v-model={row[column.property]}
                  placeholder="请选择收费项目"
                  filterable={true}
                  onInput={(val) => {
                    const { price, penaltyRatio } = this.formData.listTypeInfoList.productList[val];
                    this.$set(row, 'penalRate', `${multipliedByHundred(penaltyRatio)}%`);
                    this.$set(row, 'price', price);
                    this.$set(row, 'feeType', 4);
                    this.formData.ref.ContractDetailMessage.validate(`items.${$index}.price`);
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
            width: 190,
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
            width: 190,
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
                  v-model={row[column.property]}
                  disabled={
                    this.$route.meta.typeName === 'detail' ||
                    this.formData.listTypeInfoList.productList[this.formData.data.items[$index].productId]?.isEnergy
                  }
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
            label: '违约金比例',
            width: 100,
            prop: 'penalRate',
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
                <el-input-number
                  disabled={
                    this.$route.meta.typeName === 'detail' ||
                    this.formData.listTypeInfoList.productList[this.formData.data.items[$index].productId]?.isEnergy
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
      handleAddChild(val) {
        if (!this.formData.data.items) this.$set(this.formData.data, 'items', []);
        this.$set(this.formData.data, 'items', [
          ...this.formData.data.items,
          ...val.map((i, index) => {
            return {
              ...i,
              feeType: 4,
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
        this.$set(this.formData.data, 'items', arr);
        this.$forceUpdate();
      },
      async handleAddFee() {
        this.getFeeList(this.formData.data.projectId);
      },
      async getFeeList(id) {
        const multiPromise = this.getSelectData({
          apiName: 'multiProductList',
          params: { projectId: id },
          keepRest: true,
        });
        const normalPromise = this.getSelectData({
          apiName: 'normalProductList',
          params: { projectId: id },
          keepRest: true,
        });
        const multiFeeList = await multiPromise;
        const normalFeeList = await normalPromise;
        this.$set(this.formData.listTypeInfoList, 'productList', { ...multiFeeList, ...normalFeeList });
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
        handler(id) {
          this.getFeeList(id);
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
