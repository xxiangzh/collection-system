<template>
  <el-dialog
    title="设置系数"
    lock-scroll
    class="normal-dialog"
    append-to-body
    :visible.sync="radioVisible"
    width="490px"
    @close="handleClick('cancel')"
  >
    <el-collapse v-model="activeNames">
      <el-collapse-item v-for="(item, index) in formData.data" :key="item._id" :name="item._id">
        <template slot="title">
          <div>
            <el-button v-if="formData.data.length > 1" @click.stop="handleDelete(index)">删除</el-button>
            <el-button v-if="index === formData.data.length - 1" @click.stop="handleAdd">添加</el-button>
          </div>
          <span>自动系数方案{{ index + 1 }}</span>
        </template>
        <elm-form
          :ref-obj.sync="formData.ref[index]"
          :data="formData.data[index]"
          :field-list="formData.fieldList"
          :rules="formData.rules"
          :list-type-info="listTypeInfo"
          label-width="110px"
        >
        </elm-form>
      </el-collapse-item>
    </el-collapse>

    <span slot="footer" class="dialog-footer">
      <el-button type="primary" size="small" @click="handleClick('save')">保 存</el-button>
      <el-button size="small" @click="handleClick('reset')">重 置</el-button>
      <el-button size="small" @click="radioVisible = false">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { fetch } from '../../service/interactors';
  import { RULES, RADIO_FIELD_LIST } from '../../constant/dialogFields';

  const dataObj = {
    startFloor: '',
    endFloor: '',
    startRate: undefined,
    incRate: '',
    incFloors: undefined,
  };

  export default {
    name: 'DialogForm',
    props: {
      shareRuleId: {
        type: [String, Number],
        default: () => {},
      },
    },
    computed: {},
    data() {
      return {
        radioVisible: true,

        formData: {
          ref: [],
          rules: RULES,
          fieldList: RADIO_FIELD_LIST,
          data: [],
        },
        listTypeInfo: {},
        activeNames: [],
      };
    },
    mounted() {
      this.init();
    },
    methods: {
      async init() {
        const data = (await fetch({ shareRuleId: this.shareRuleId }, 'getAutoRadioSet')) ?? [];
        this.formData.data = data.map(({ startFloor, endFloor, startRate, incRate, incFloors }) => ({
          ...{ startFloor, endFloor, startRate, incRate, incFloors, _id: Date.now() },
        }));
        if (!this.formData.data.length) this.handleAdd();
        this.activeNames = this.formData.data.map((item) => item._id);
      },
      handleDelete(index) {
        this.formData.data.splice(index, 1);
      },
      handleAdd() {
        const item = { ...dataObj, _id: Date.now() };
        this.formData.data.push(item);
        this.activeNames.push(item._id);
      },
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            Promise.all(this.formData.ref.map((v) => v?.validate())).then(async () => {
              await fetch(
                {
                  shareRuleAutoRateList: this.formData.data.map(({ startFloor, endFloor, startRate, incRate, incFloors }) => ({
                    startFloor,
                    endFloor,
                    startRate,
                    incRate,
                    incFloors,
                    shareRuleId: this.shareRuleId,
                  })),
                  shareRuleId: this.shareRuleId,
                },
                'handleSetWeight'
              );
              this.$emit('refreshTable');
              this.$emit('input', false);
            });
            break;
          case 'reset':
            this.formData.data.forEach((item) => {
              Object.keys(item).forEach((key) => {
                if (key !== '_id') item[key] = 0;
              });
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
<style lang="scss" scoped>
  ::v-deep .el-collapse-item {
    .el-collapse-item__header {
      flex-direction: row-reverse;
      font-size: 14px;
      font-weight: 600;
      height: 64px;
      line-height: 64px;
      > span {
        margin-right: auto;
      }
      .el-collapse-item__arrow {
        margin-left: 0;
      }
    }
    .el-collapse-item__content {
      display: flex;
      background: #fafafa;
      padding: 20px 0 0px 34px;
      .el-input-number {
        width: 220px;
      }
    }
  }
</style>
