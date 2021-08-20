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
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      :btnList="formData.btnList"
      @handleClick="handleClick"
      label-width="150px"
    >
    </elm-form>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';

  export default {
    name: 'DialogForm',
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
        formData: {
          ref: null,
          data: {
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
          btnList: [
            { label: '保存', type: 'primary', event: 'save' },
            { label: '取 消', event: 'cancel' },
          ],
          fieldList: [
            {
              label: '项目名称',
              value: 'projectId',
              type: 'select',
              list: 'proList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                filterable: true,
              },
            },
            {
              label: '停车场名称',
              value: 'spaceParkId',
              type: 'select',
              list: 'parkList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                filterable: true,
              },
            },
            {
              label: '车位号',
              value: 'no',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              label: '产权类型',
              value: 'businessType',
              type: 'select',
              list: 'bType',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                filterable: true,
              },
            },
            {
              label: '产权人名称',
              value: 'ownerName',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              label: '车位类型',
              value: 'type',
              type: 'select',
              list: 'cType',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                filterable: true,
              },
            },
            {
              label: '管理费单价',
              value: 'price',
              type: 'input',
              el: {
                clearable: true,
                type: 'number',
                min: 0,
              },
            },
            {
              label: '车牌号',
              value: 'carNo',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              type: 'button',
              className: 'form-item--btns',
            },
          ],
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
