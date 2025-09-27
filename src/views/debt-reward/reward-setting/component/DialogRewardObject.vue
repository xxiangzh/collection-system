<template>
  <el-dialog :title="dialogData.title" lock-scroll class="normal-dialog" :visible.sync="dialogData.show" width="460px">
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="110px"
      @handleClick="handleClick"
    >
      <template v-slot:form-bonusList>
        <add-minus
          :value="formData.data.bonusList"
          :class-name="`increase-area ${disabledAdd ? 'disabledAdd' : ''}`"
          :max-length="listTypeInfo.ratioList.length"
          :btnStyleObj="btnStyleObj"
          @add="handleAdd"
          @remove="handleRemove"
          :alignItems="'flex-end'"
        >
          <template v-slot="{ row, index }">
            <div>
              <el-form-item
                class="el-form-item el-form-item--small"
                label="奖励对象名称"
                :prop="`bonusList.${index}.bonusType`"
                :rules="formData.rules.bonusType"
              >
                <el-select clearable filterable v-model="row.bonusType" placeholder="请选择奖励对象名称">
                  <el-option
                    v-for="item in listTypeInfo.ratioList.filter(
                      (i) => !formData.data.bonusList.find((it) => it.bonusType === i.code && it.bonusType !== row.bonusType)
                    )"
                    :key="item.code"
                    :label="item.name"
                    :value="item.code"
                    :disabled="isDisabled(item)"
                  />
                </el-select>
              </el-form-item>
              <el-form-item
                class="el-form-item el-form-item--small"
                label="分配比例"
                :prop="`bonusList.${index}.bonusRatio`"
                :rules="formData.rules.bonusRatio"
              >
                <el-input
                  type="text"
                  v-inputLimit="{ limit: 2, type: '+', max: 100, min: 0 }"
                  clearable
                  v-model="row.bonusRatio"
                  placeholder="请输入分配比例"
                >
                  <template slot="append">%</template>
                </el-input>
              </el-form-item>
            </div>
          </template>
        </add-minus>
      </template>
    </elm-form>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" :loading="loading">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import Api from '../service/api';
  import { deepClone } from '@/utils/util';

  const bonusObj = {
    bonusRatio: undefined,
    bonusType: '',
  };

  export default {
    name: 'DialogRewardObject',
    props: ['dialogData'],
    data() {
      return {
        btnStyleObj: {
          'margin-left': '5px',
          'margin-bottom': '5px',
        },
        listTypeInfo: {
          ratioList: [],
        },
        formData: {
          ref: null,
          data: {
            clearName: '',
            bonusList: [],
          },
          rules: {
            bonusType: { required: true, message: '请选择奖励对象', trigger: 'change' },
            bonusRatio: { required: true, message: '请输入分配比例', trigger: 'change' },
          },
          btnList: [],
          fieldList: [
            {
              label: '分润方案名称',
              value: 'clearName',
              type: 'input',
              required: true,
              el: {
                disabled: true,
              },
            },
            {
              value: 'bonusList',
              type: 'slotChunk',
              required: true,
            },
          ],
        },
        loading: false,
      };
    },
    computed: {
      isAllPayee() {
        return this.formData.data.bonusList.find((it) => it.bonusType === 'ALL_PAYEE');
      },
      hasAllPayee() {
        return this.listTypeInfo.ratioList.find((it) => it.code === 'ALL_PAYEE');
      },
      disabledAdd() {
        return (
          this.formData.data.bonusList.length >=
          (this.isAllPayee ? 1 : this.listTypeInfo.ratioList.length - (this.hasAllPayee ? 1 : 0))
        );
      },
    },
    async created() {
      const [{ data: ratioList }, { data: rewardObj }] = await Promise.all([
        Api.baseApi({}, 'getRewardType'),
        Api.baseApi({ id: this.dialogData.data.id }, 'getRewardObj'),
      ]);
      this.listTypeInfo.ratioList = ratioList.map((item) => ({
        ...item,
        name: item.name === '清欠员工' && this.dialogData.data.bizType === 'GROUP' ? '员工' : item.name,
      }));
      this.formData.data.clearName = this.dialogData.data.clearName;
      this.formData.data.clearId = this.dialogData.data.id;
      this.formData.data.bonusList = rewardObj.ratioList?.length === 0 ? [deepClone(bonusObj)] : rewardObj.ratioList;
    },
    methods: {
      isDisabled(item) {
        if (item.code !== 'ALL_PAYEE') return false;
        return this.formData.data.bonusList.length > 1;
      },
      handleAdd() {
        this.formData.data.bonusList.push(deepClone(bonusObj));
      },
      handleRemove(index) {
        this.formData.data.bonusList.splice(index, 1);
      },
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                try {
                  this.loading = true;
                  await Api.baseApi(this.formData.data, 'savebonus');
                  this.$message.success('操作成功');
                  this.$emit('input', false);
                } finally {
                  this.loading = false;
                }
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
  .normal-dialog::v-deep {
    .add-minus--item .el-form-item {
      margin-bottom: 18px;
    }
    .add-minus .icon-class {
      margin-top: 6px;
    }
    .el-form-item--small.el-form-item:last-child {
      margin-bottom: 0;
    }
    .add-minus--item .el-input {
      width: 240px;
    }
    .increase-area.disabledAdd .el-icon-circle-plus {
      display: none;
    }
  }
</style>
