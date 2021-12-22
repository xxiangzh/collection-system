<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogData.show"
    width="450px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="dialogData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="120px"
      @handleClick="handleClick"
      @handleEvent="handleEvent"
    />
  </el-dialog>
</template>

<script lang="jsx">
  import { mapState, mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData';
  import { useProjectList } from '@/hooks/event/useProject';
  import { deepClone } from '@/utils/util';
  import { RULES, BTN_LIST } from '../constant/fields';

  export default {
    name: 'DialogForm',
    props: ['dialogData'],
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {},
        formData: {
          ref: null,
          data: {},
          rules: RULES,
          btnList: BTN_LIST,
        },
      };
    },
    computed: {
      ...mapState('project', ['projectList']),
    },
    watch: {
      'dialogData.show': {
        async handler(val) {
          if (val) {
            this.$nextTick(() => this.formData.ref.clearValidate());
            this.listTypeInfo.projectList = this.projectList;
            this.listTypeInfo.cityList = await this.getSelectData({
              apiName: 'listCitiesByCurrentEmployee',
              alias: { label: 'text', value: 'code' },
            });
            this.listTypeInfo.antiMonthCloseList = await useDictionary('MTOPTP');
            this.formData.data = deepClone(this.dialogData.data);
          }
        },
      },
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                this.$emit('action', 'save', this.formData.data);
              }
            });
            break;
          case 'cancel':
            this.formData.ref.resetFields();
            this.$set(this.dialogData, 'show', false);
            break;
          default:
            break;
        }
      },
      async handleEvent(ev) {
        switch (ev) {
          case 'cityList':
            const { projectList } = await useProjectList(this.formData.data);
            this.listTypeInfo.projectList = projectList;
            this.$set(this.formData.data, 'projectId', '');
            break;
          default:
            break;
        }
      },
    },
  };
</script>
