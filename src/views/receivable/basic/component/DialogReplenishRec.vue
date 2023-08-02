<template>
  <el-dialog
    @close="$emit('input', false)"
    title="补生成应收"
    lock-scroll
    class="normal-dialog form-dialog"
    :visible.sync="dialogVisible"
    width="400px"
  >
    <el-form ref="form" class="elm-form" label-width="80px" :model="form" :rules="rules">
      <el-form-item required prop="recWay" label="生成方式">
        <el-radio-group
          v-model="form.recWay"
          @change="
            () => {
              form.recRange = [];
              Object.values(recWayList).forEach((i) => {
                form[`start${i.value}`] = '';
                form[`end${i.value}`] = '';
              });
            }
          "
        >
          <el-radio v-for="item in recWayList" :key="item.value" :label="item.value"> 按{{ item.label }}生成 </el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item prop="recRange" :label="`计费${recWayList[form.recWay].label}`">
        <el-date-picker
          :clearable="false"
          v-model="form.recRange"
          value-format="yyyy-MM-dd"
          :type="`${recWayList[form.recWay].rangeType}range`"
          :start-placeholder="`开始${recWayList[form.recWay].label}`"
          :end-placeholder="`结束${recWayList[form.recWay].label}`"
          :picker-options="{
            disabledDate: (time) => {
              return time.getTime() > Date.now();
            },
          }"
          @change="
            (val) => {
              form[`start${recWayList[form.recWay].value}`] = val[0];
              form[`end${recWayList[form.recWay].value}`] = val[1];
            }
          "
        />
      </el-form-item>
      <el-form-item required prop="productId" label="收费项">
        <el-select v-model="form.productId" placeholder="请选择收费项">
          <el-option v-for="item in listTypeInfo.feeList" :key="item.productId" :label="item.name" :value="item.productId" />
        </el-select>
      </el-form-item>
    </el-form>
    <span slot="footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick> 确定 </el-button>
      <el-button @click="$emit('input', false)">取消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { fetch } from '../service/interactors';
  import { loadingFun } from '@/utils/util';

  export default {
    name: 'DialogReplenishRec',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
      };
      this.rules = {
        recRange: [{ required: true, message: `应收${this.recWayList[this.form.recWay]?.label}不能为空` }],
        productId: [{ required: true, message: `收费项不能为空` }],
      };
      const { chargeObjectId, chargeObjectType, projectId, customerId, customerType } = this.form;
      const _feeList = await this.getSelectData({
        apiName: 'isRelationProductList',
        params: {
          chargeObjects: [{ chargeObjectId, chargeObjectType, customerId, customerType }],
          projectId,
        },
        format: false,
      });
      this.listTypeInfo.feeList = _feeList.filter((i) => i.fromProductId === 0 && i.isEnergy === false);
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          feeList: [],
        },
        form: {
          recWay: 'Time',
          recRange: [],
          endMonth: '',
          endTime: '',
          productId: '',
          startMonth: '',
          startTime: '',
        },
        recWayList: {
          Time: {
            value: 'Time',
            rangeType: 'date',
            label: '日期',
          },
          Month: {
            value: 'Month',
            rangeType: 'month',
            label: '月份',
          },
        },
        rules: {},
      };
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('table', ['getTableData']),
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.$refs.form.validate(async (valid) => {
              if (valid) {
                loadingFun(
                  () => fetch(this.form, 'supplementCreate'),
                  () => {
                    this.$emit('input', false);
                    this.getTableData();
                  }
                );
              }
            });
            break;
          default:
            break;
        }
      },
    },
  };
</script>
