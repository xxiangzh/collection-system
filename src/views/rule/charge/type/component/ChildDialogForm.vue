<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="500px"
    @close="handleClick('cancel')"
  >
    <elm-form
      :ref-obj.sync="ref"
      :data="form"
      :field-list="fieldList"
      :rules="rules"
      :list-type-info="listTypeInfo"
      @handleClick="handleClick"
      label-width="150px"
    >
    </elm-form>
    <elm-form
      :ref-obj.sync="ref2"
      :data="form"
      :field-list="fieldList2"
      :rules="rules"
      :list-type-info="listTypeInfo"
      @handleClick="handleClick"
      label-width="150px"
    >
    </elm-form>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import formMixin from '../constant/form.mixin.js';

  export default {
    name: 'DialogForm',
    mixins: [formMixin],
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    computed: {
      dialogTitle() {
        return this.updateRow?.isEdit ? '修改车位' : `新建车位`;
      },
    },
    data() {
      return {
        dialogVisible: true,
        // 禁止重复提交
        disableSubmit: false,
        listTypeInfo: {
          proList: [],
          parkList: [],
          bType: [],
          cType: [],
        },
        ref: null,
        ref2: null,
        form: {
          projectId: '',
          spaceParkId: '',
          no: '',
          businessType: null,
          type: null,
          ownerName: '',
          price: null,
          carNo: '',
        },
        rules: {
          projectId: [{ required: true, message: '请选择项目', trigger: 'change' }],
          spaceParkId: [{ required: true, message: '请选择停车场', trigger: 'change' }],
          no: [{ required: true, message: '请输入停车场车位号', trigger: 'blur' }],
        },
      };
    },
    mounted() {
      if (this.updateRow?.isEdit) {
        this.formData.data = {
          ...this.updateRow,
        };
      }
    },
    methods: {
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                if (this.disableSubmit) return;
                this.disableSubmit = true;

                // 修改
                if (this.updateRow?.isEdit) {
                  await this.handleUpdate({
                    ...this.formData.data,
                    id: this.updateRow.id,
                  });
                } else {
                  await this.handleSave(this.formData.data);
                }
                this.disableSubmit = false;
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
