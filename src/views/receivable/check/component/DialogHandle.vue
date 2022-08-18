<template>
  <el-dialog
    :title="title"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="400px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      :btnList="formData.btnList"
      label-width="auto"
    />
    <span slot="footer" class="flex-center" v-if="updateRow.isEdit">
      <el-button type="primary" @click="handleClick('save')">确 认</el-button>
      <el-button @click="handleClick('cancel')">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { RULES, FIELD_LIST, BTN_LIST } from '../constant/fields.jsx';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          processModeList: [],
        },
        formData: {
          ref: null,
          rules: RULES,
          fieldList: FIELD_LIST,
          btnList: BTN_LIST,
          data: {},
        },
      };
    },
    watch: {
      'updateRow.isEdit': {
        handler(val) {
          console.log('updateRow.isEdit', val);
          this.formData.fieldList.map((item) => {
            if (item.value === 'processMode' || item.value === 'description') {
              item.el.disabled = !val;
            }
            return item;
          });
        },
        immediate: true,
        deep: true,
      },
    },
    computed: {
      title() {
        return this.updateRow?.isEdit ? '处理异常' : '查看详情';
      },
    },
    async created() {
      this.formData.data = { ...this.formData.data, ...this.updateRow.row };
      this.listTypeInfo.processModeList = await useDictionary('ERRPM');
    },
    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'cancel':
            this.formData.ref.resetFields();
            this.$emit('input', false);
            break;
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                // console.log(this.formData.data, 'this.formData.data');
                await this.handleUpdate({
                  params: {
                    ...this.formData.data,
                  },
                  reqType: 'put',
                });
                this.$emit('input', false);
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
