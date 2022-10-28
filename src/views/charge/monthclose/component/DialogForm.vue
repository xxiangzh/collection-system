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
  import { deepClone, formatTime } from '@/utils/util';
  import { BTN_LIST } from '../constant/fields';
  import Api from '../service/api';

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
          rules: {
            periodEndTime: [
              {
                validator: (rule, value, callback) => {
                  if (value && Date.parse(value) <= Date.parse(this.formData.data.periodStartTime)) {
                    callback(new Error('当前月结时间必须大于上次月结时间'));
                  } else {
                    callback();
                  }
                },
                trigger: ['change', 'blur'],
              },
            ],
          },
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
      async handleEvent(ev, val) {
        switch (ev) {
          case 'cityList':
            const { projectList } = await useProjectList(this.formData.data);
            this.$delete(this.listTypeInfo, 'projectList');
            this.listTypeInfo.projectList = projectList;
            this.$set(this.formData.data, 'projectId', '');
            break;
          case 'projectId':
            if (this.dialogData.type === 'add') {
              const { data } = await Api.baseApi({ projectId: val }, 'getLast');
              this.$set(this.formData.data, 'periodStartTime', data?.periodEndTime);
              const curCloseMonth = !data?.closeMonth
                ? new Date()
                : new Date(new Date(data?.closeMonth).getFullYear(), new Date(data?.closeMonth).getMonth() + 1, 1);
              this.$set(this.formData.data, 'closeMonth', formatTime(curCloseMonth, '{y}-{m}'));
            }
            break;
          default:
            break;
        }
      },
    },
  };
</script>
