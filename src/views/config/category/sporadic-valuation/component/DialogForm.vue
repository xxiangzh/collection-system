<template>
  <el-dialog
    :title="title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="600px"
    @close="handleClick('cancel')"
    custom-class="sporadic-valuation-dialog"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="selectList"
      @handleClick="handleClick"
      @handleEvent="handleEvent"
      label-width="110px"
      class="sporadic-valuation"
    >
      <!-- style="width: 500px" -->
      <template v-slot:form-isEnabled>
        <el-radio v-for="(i, index) in listTypeInfo.enableList" :key="index" v-model="formData.data.isEnabled" :label="i.value">{{
          i.label
        }}</el-radio>
      </template>
      <template v-slot:form-price>
        <div style="display: flex; align-items: center">
          <el-input-number
            placeholder="请输入单价"
            :controls="false"
            v-model="formData.data.price"
            @change="handleEvent('price')"
            class="input-with-select"
          />
          <el-select v-model="formData.data.unit" slot="append" placeholder="请选择" class="dialog-select">
            <el-option
              v-for="(item, index) in selectList.unitList"
              :key="index"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
        </div>
      </template>
      <template v-slot:form-unitPriceList>
        <add-minus
          :value="formData.data.unitPriceList"
          @add="
            () => {
              formData.data.unitPriceList.push({
                price: undefined,
                type: unitDefault,
              });
            }
          "
          @remove="
            (index) => {
              formData.data.unitPriceList.splice(index, 1);
            }
          "
        >
          <template slot-scope="scope">
            <el-row :gutter="5" style="width: 100%" type="flex" align="middle">
              <el-col :span="14">
                <el-form-item
                  :prop="`unitPriceList.${scope.index}.price`"
                  :rules="[
                    {
                      required: true,
                      message: '请输入单价',
                      trigger: 'blur',
                    },
                  ]"
                  label="单价"
                >
                  <el-input-number placeholder="请输入单价" :controls="false" v-model="scope.row.price" />
                </el-form-item>
              </el-col>
              <el-col :span="10">
                <el-select v-model="scope.row.type" placeholder="请选择" class="dialog-select" style="width: 100%">
                  <el-option
                    v-for="(item, index) in selectList.unitList"
                    :key="index"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </el-col>
            </el-row>
          </template>
        </add-minus>
      </template>
      <template v-slot:form-ladderPrice>
        <div class="ladder-price" :style="{ padding: '0 30px' }"
          ><ladder
            v-model="formData.data.ladderPrice"
            ref="ladder"
            @getPrices="(val) => (formData.ladderPriceNum = val)"
            :note="note"
        /></div>
      </template>
    </elm-form>
    <span slot="footer" class="flex-center">
      <el-button type="primary" @click="handleClick('save')">提 交</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { getProductList } from '../service/interactors';
  import { FORM_FIELD_LIST, RULES } from '../constant/searchFields';
  import AddMinus from '@/components/Add-minus/index.vue';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
      listTypeInfo: {
        type: Object,
        default: () => {},
      },
    },
    components: {
      AddMinus,
    },
    data() {
      return {
        dialogVisible: true,
        selectList: {
          productList: [],
        },
        formData: {
          ref: 'form',
          fieldList: FORM_FIELD_LIST,
          rules: RULES,
          data: {
            name: '', // 计价方案名称
            code: '', // 计价方案编码
            categoryId: undefined, // 收费类别
            productId: undefined, // 收费项
            valuationType: 'FIXED', // 收费项
            price: undefined, // 单价
            unit: undefined, // 单位
            isEnabled: true, // 是否启用
            ladderPrice: [], // 阶梯价格
            ladderPriceNum: 0, // 阶梯价格数量
            unitPriceList: [
              {
                price: undefined,
                type: '',
              },
            ],
          },
        },
        note: {
          headerText: '区间界限包含下限界限不包含上限界限',
          splitText: '界限',
        },
        unitDefault: '',
      };
    },
    computed: {
      title() {
        return this.updateRow?.isEdit ? '编辑零星计价方案' : '新增零星计价方案';
      },
    },
    watch: {
      'formData.data.valuationType': {
        handler(val) {
          this.$nextTick(() => this.formData.ref.clearValidate());
          if (val !== 'LADDER') {
            this.formData.data.ladderPrice = [];
          }
        },
      },
    },
    mounted() {
      this.init();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),

      async init() {
        // 返回的ladderPrice未字符串格式
        if (this.updateRow?.isEdit && this.updateRow.valuationType === 'LADDER') {
          this.formData.data = { ...this.formData.data, ...this.updateRow, ladderPrice: JSON.parse(this.updateRow.ladderPrice) };
        } else {
          this.formData.data = { ...this.formData.data, ...this.updateRow };
        }
        this.selectList.productList = await getProductList({
          categoryId: this.formData.data.categoryId,
          // isEnabled: true,
          isIncludeDisabled: false,
        });

        this.selectList = { ...this.selectList, ...this.listTypeInfo };
        // 解决重新进入显示阶梯图bug
        this.changeItemShow(this.formData.data.valuationType, FORM_FIELD_LIST);
        this.selectList.valuationTypeList.MULT_UNIT = {
          value: 'MULTI_UNIT',
          label: '多单价收费',
        };
        console.log(this.selectList.valuationTypeList);
        this.unitDefault = Object.values(this.selectList.unitList)[0].value;
        this.formData.data.unit = this.unitDefault;
        this.formData.data.unitPriceList[0].type = this.unitDefault;
      },

      async handleEvent(ev, value) {
        switch (ev) {
          case 'categoryEvent':
            this.selectList.productList = await getProductList({
              categoryId: this.formData.data.categoryId,
              // isEnabled: true,
              isIncludeDisabled: false,
            });
            this.formData.data.productId = undefined;
            break;
          case 'valuationTypeEvent':
            this.changeItemShow(value, FORM_FIELD_LIST);
            break;
          case 'price':
          case 'minAmount':
            const curValueArr = `${this.formData.data[ev]}`.split('.');
            if (curValueArr[1]?.length > 10) {
              this.$nextTick(() => {
                this.formData.data[ev] = Number(`${curValueArr[0]}.${curValueArr[1].substring(0, 10)}`);
              });
            }
            break;
          default:
            break;
        }
      },

      // 修改filedList中的item显示或隐藏
      changeItemShow(value, arr) {
        arr.forEach((item) => {
          if (item.show_flag) {
            item.show = typeof item.show_flag === 'string' ? item.show_flag === value : !!item.show_flag.includes(value);
          }
        });
      },

      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                this.$refs.ladder ? await this.$refs.ladder.validate() : '';
                const ladderPrice = JSON.stringify(this.formData.data.ladderPrice);
                const paramData = {
                  params: {
                    ...this.formData.data,
                    ladderPrice,
                  },
                  typeName: 'config-sporadic-valuation',
                };
                if (this.updateRow?.isEdit) {
                  await this.handleUpdate(paramData);
                } else {
                  await this.handleSave(paramData);
                }
                this.$emit('input', false);
              }
            });
            break;
          case 'cancel':
            this.formData.ref.resetFields();
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
<style lang="scss" scoped>
  ::v-deep .sporadic-valuation-dialog {
    padding-right: 20px;
  }
  ::v-deep .elm-form.sporadic-valuation {
    .el-form-item {
      &__content {
        .el-input,
        .el-select,
        .el-textarea,
        .el-cascader {
          width: 100%;
        }
        // .el-input-number {
        //   .el-input {
        //     width: inherit;
        //   }
        // }
      }
    }
    .input-with-select {
      .el-input-group__append {
        width: 50%;
        .dialog-select {
          width: 128%;
        }
      }
    }
    .el-input-number.is-without-controls {
      width: 100%;
      margin-right: 6px;
      line-height: inherit;
    }
    .ladder-price {
      .el-form-item__content {
        margin-left: 0px !important;
      }
    }
  }
  .dialog {
    padding-right: 30px;
  }
</style>
