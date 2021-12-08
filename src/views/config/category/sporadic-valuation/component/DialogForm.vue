<template>
  <el-dialog
    :title="title"
    lock-scroll
    class="normal-dialog sporadic-valuation"
    :visible.sync="dialogVisible"
    width="632px"
    @close="handleClick('cancel')"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="selectList"
      @handleClick="handleClick"
      @handleEvent="handleEvent"
      label-width="120px"
    >
      <!-- style="width: 500px" -->
      <template v-slot:form-isEnabled>
        <el-radio v-for="(i, index) in listTypeInfo.enableList" :key="index" v-model="formData.data.isEnabled" :label="i.value">{{
          i.label
        }}</el-radio>
      </template>
      <template v-slot:form-price>
        <el-input placeholder="请输入内容" v-model="formData.data.price" class="input-with-select">
          <el-select v-model="formData.data.unit" slot="append" placeholder="请选择" class="dialog-select">
            <el-option
              v-for="(item, index) in selectList.unitList"
              :key="index"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
        </el-input>
      </template>
      <template v-slot:form-ladderPrice>
        <div class="ladder-price" :style="{ padding: '0 30px' }"
          ><ladder v-model="formData.data.ladderPrice" ref="ladder" :note="note"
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
    data() {
      return {
        dialogVisible: true,
        selectList: {
          productList: [],
        },

        formData: {
          ref: null,
          fieldList: FORM_FIELD_LIST,
          rules: RULES,

          data: {
            name: '', // 计价方案名称
            code: '', // 计价方案编码
            categoryId: undefined, // 收费类别
            productId: undefined, // 收费项
            valuationType: 'FIXED', // 收费项
            price: '', // 单价
            unit: undefined, // 单位
            isEnabled: true, // 是否启用
            ladderPrice: [], // 阶梯价格
          },
        },
        note: {
          headerText: '区间界限包含下限界限不包含上限界限',
          splitText: '界限',
        },
      };
    },
    computed: {
      title() {
        return this.updateRow?.isEdit ? '编辑零星计价方案' : '新增零星计价方案';
      },
    },
    watch: {},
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
        this.formData.data = { ...this.formData.data, ...this.updateRow };
        this.selectList.productList = await getProductList({
          categoryId: this.formData.data.categoryId,
        });

        // 返回的ladderPrice未字符串格式
        if (this.updateRow?.isEdit && this.updateRow.valuationType === 'LADDER') {
          this.formData.data.ladderPrice = JSON.parse(this.updateRow.ladderPrice);
        }
        this.selectList = { ...this.selectList, ...this.listTypeInfo };
        // 解决重新进入显示阶梯图bug
        this.changeItemShow(this.formData.data.valuationType, FORM_FIELD_LIST);
      },

      async handleEvent(ev, value) {
        if (ev === 'categoryEvent') {
          this.selectList.productList = await getProductList({
            categoryId: this.formData.data.categoryId,
          });
          console.log(this.selectList.productList, 'this.selectList.productList');
        } else if (ev === 'valuationTypeEvent') {
          this.changeItemShow(value, FORM_FIELD_LIST);
        }
      },

      // 修改filedList中的item显示或隐藏
      changeItemShow(value, arr) {
        arr.forEach((item) => {
          if (item.show_flag === value) {
            item.show = true;
          } else if (item.show_flag && item.show_flag !== value) {
            item.show = false;
          }
        });
      },

      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                const ladderPrice = JSON.stringify(this.formData.data.ladderPrice);
                await this.handleSave({
                  params: {
                    ...this.formData.data,
                    ladderPrice,
                  },
                  typeName: 'config-sporadic-valuation',
                });
                this.$emit('input', false);
              }
            });
            break;
          case 'update':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                const ladderPrice = JSON.stringify(this.formData.data.ladderPrice);
                await this.handleUpdate({
                  params: {
                    ...this.formData.data,
                    ladderPrice,
                  },
                  typeName: 'config-sporadic-valuation',
                });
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
<style lang="scss">
  .sporadic-valuation {
    .elm-form {
      .el-form-item {
        &__content {
          .el-input,
          .el-select,
          .el-textarea,
          .el-cascader {
            width: 100%;
          }
          .el-input-number {
            .el-input {
              width: inherit;
            }
          }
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
        width: 40px;
        margin-right: 6px;
      }
      .ladder-price {
        .el-form-item__content {
          margin-left: 0px !important;
        }
      }
    }
  }
  // .normal-dialog {
  // }
</style>
