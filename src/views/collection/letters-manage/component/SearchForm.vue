<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
    @reset="handleEvent('reset')"
  >
    <template v-slot:form-imgFlag>
      <el-select
        v-model="imgSelects"
        multiple
        placeholder="请选择附件证据"
        @change="handleEvent('imgSelect')"
        popper-class="no-select-all"
      >
        <el-option
          v-for="option in listTypeInfo.imgStatusList"
          :key="option.value"
          :label="option.label"
          :value="option.value"
          :disabled="isOptionDisabled(option.value)"
        />
      </el-select>
    </template>
  </search-form-prefix>
</template>

<script>
  import { mapActions } from 'vuex';
  import searchFormPrefix from '@/components/SearchFormPrefix/index.vue';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { iocConfirmErrorList } from '../constant/enums';

  export default {
    name: 'SearchForm',
    components: {
      searchFormPrefix,
    },
    data() {
      return {
        listTypeInfo: {
          printList: [
            { label: '未打印', value: false },
            { label: '已打印', value: true },
          ],
          sendStatusList: [
            { label: '待邮寄', value: 'WAITING' },
            { label: '已邮寄', value: 'DOWN' },
          ],
          typeList: [],
          collectionRuleList: [],
          collectionActionLetterTypeList: [],
          iocConfirmErrorList,
          imgStatusList: [
            { label: '未上传', value: 'none' },
            { label: '已上传函件照片', value: 'letterImgFlag' },
            { label: '已上传面单照片', value: 'waybillImgFlag' },
            { label: '已上传运单截图', value: 'traceImgFlag' },
          ],
        },
        formData: {
          ref: null,
          data: {
            chargeObjectName: '',
            customerName: '',
            waybillNo: '',
            isPrint: '',
            sendStatus: '',
            letterType: '',
            ruleIds: [],
            collectionActionId: '',
          },
          rules: {},
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
          fieldList: [
            {
              label: '计费对象',
              value: 'chargeObjectName',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
                placeholder: '请输入楼栋/房号/公区',
              },
            },
            {
              label: '客户名称',
              value: 'customerName',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
              },
            },
            {
              label: '打印状态',
              value: 'isPrint',
              type: 'select',
              list: 'printList',
              hidden: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            {
              label: '邮寄状态',
              value: 'sendStatus',
              type: 'select',
              list: 'sendStatusList',
              hidden: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            {
              label: '运单号',
              value: 'waybillNo',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
              },
            },
            {
              label: '函件类型',
              value: 'letterType',
              type: 'select',
              list: 'typeList',
              hidden: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            {
              label: '催收策略',
              value: 'ruleIds',
              type: 'select',
              list: 'collectionRuleList',
              hidden: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                filterable: true,
                multiple: true,
                'collapse-tags': true,
              },
            },
            {
              label: '催收行为',
              value: 'actionId',
              type: 'select',
              list: 'collectionActionLetterTypeList',
              hidden: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            {
              label: '确认结果',
              value: 'iocConfirmErrorFlag',
              type: 'select',
              list: 'iocConfirmErrorList',
              hidden: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            {
              label: '生成时间',
              value: 'createTime',
              type: 'date',
              hidden: true,
              event: 'createTime',
              el: {
                clearable: true,
                type: 'daterange',
                valueFormat: 'yyyy-MM-dd HH:mm:ss',
                'default-time': ['00:00:00', '23:59:59'],
              },
            },
            {
              label: '附件证据',
              value: 'imgFlag',
              type: 'slot',
              slotName: 'form-imgFlag',
              hidden: true,
            },
          ],
        },
        imgSelects: [],
      };
    },
    async created() {
      const [typeList, collectionRuleList, collectionActionLetterTypeList] = await Promise.all([
        useDictionary('LETTP'),
        this.getSelectData({
          apiName: 'collectionRuleList',
          alias: { label: 'name', value: 'id' },
        }),
        this.getSelectData({
          apiName: 'collectionActionLetterTypeList',
          alias: { label: 'name', value: 'id' },
        }),
      ]);
      this.listTypeInfo.typeList = typeList;
      this.listTypeInfo.collectionRuleList = collectionRuleList;
      this.listTypeInfo.collectionActionLetterTypeList = collectionActionLetterTypeList;
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      isOptionDisabled(value) {
        if (value === 'none') {
          return this.imgSelects.some((val) => val !== 'none');
        } else {
          return this.imgSelects.includes('none');
        }
      },
      getFormData() {
        return this.formData.data;
      },
      handleEvent(ev, val) {
        switch (ev) {
          case 'createTime':
            const [createTimeStart, createTimeEnd] = val || [];
            this.$set(this.formData.data, 'createTimeStart', createTimeStart);
            this.$set(this.formData.data, 'createTimeEnd', createTimeEnd);
            break;
          case 'imgSelect':
            const keys = ['letterImgFlag', 'waybillImgFlag', 'traceImgFlag'];
            keys.forEach((key) => {
              this.$set(
                this.formData.data,
                key,
                this.imgSelects.includes('none') ? false : this.imgSelects.includes(key) ? true : undefined
              );
            });
            break;
          case 'reset':
            this.imgSelects = [];
            this.handleEvent('imgSelect');
            break;
          default:
            break;
        }
      },
    },
  };
</script>
<style>
  /* 隐藏全选框 */
  .no-select-all .el-select-dropdown__item:first-child {
    display: none;
  }
</style>
