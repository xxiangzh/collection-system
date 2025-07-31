<template>
  <el-collapse v-model="activeNames" v-loading="!isInit">
    <el-collapse-item :name="getUniqueId(item)" v-for="(item, index) in acts" :key="getUniqueId(item)">
      <template slot="title">
        <div v-if="!disabled">
          <el-button @click.stop="handleRemove(index)" v-if="acts.length > 1">删除</el-button>
          <el-button @click.stop="handleAdd" v-if="acts.length - 1 === index">添加</el-button>
        </div>
        <span style="margin-right: auto">催收行为组{{ index + 1 }}</span>
      </template>
      <ActItem
        v-if="isInit"
        ref="actItemRef"
        :itemData="item"
        :initListTypeInfo="listTypeInfo"
        :disabled="disabled"
        :isConditionV1="isConditionV1"
      ></ActItem>
    </el-collapse-item>
  </el-collapse>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import ActItem from './ActItem.vue';

  const newActObj = () => ({
    collectionActionId: '', // 催收行为
    combineCode: '',
    conditions: [], // 催收条件组
    cyclePer: '', // 行为周期
    cycleUnit: 'NONE', // 行为周期单位
    endTime: '', // 生效期限-结束时间
    startTime: '', // 生效期限-开始时间
    templateCode: '', // 短信模板
    cycleDay: '', // 执行日期
    executeTimeList: null, // 执行时间
    time: null, // 生效期限
    _id: Date.now(),
    notGenMonthsAfterGen: null,
    notGenMonthsAfterExpress: null,
    deadlineHour: '',
    taskEndTime: '', // 执行结束日期
    needConfirmFlag: '',
    crowdId: '', // 催收人群ID（来源于标签平台-人群管理）
    crowdName: '', // 催收人群名称
  });

  export default {
    components: { ActItem },
    props: {
      data: {
        type: Array,
        default: () => [],
      },
      disabled: {
        type: Boolean,
        default: false,
      },
      isConditionV1: Boolean,
    },
    data() {
      return {
        acts: [],
        listTypeInfo: {
          conditionList: [],
          connectList: [
            {
              label: '且',
              value: 'AND',
            },
            {
              label: '或',
              value: 'OR',
            },
          ],
          compareList: [],
          collectionActionList: [],
          cycleList: [],
          templateList: [],
          crowdList: [],
        },
        activeNames: [],
        isInit: false,
      };
    },
    watch: {
      data: {
        handler() {
          if (this.acts !== this.data) {
            this.acts = this.data;
            if (!this.acts.length) {
              this.handleAdd();
            } else {
              this.activeNames = this.acts.map(this.getUniqueId);
            }
          }
        },
        immediate: true,
      },
    },
    async created() {
      await this.init();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        console.log('---------');
        this.listTypeInfo.conditionList = await useDictionary('CLTCD');
        this.listTypeInfo.compareList = await useDictionary('CDOPT');
        this.listTypeInfo.cycleList = await useDictionary('BHCCPD');
        delete this.listTypeInfo.cycleList.QUATER;
        this.listTypeInfo.collectionActionList = await this.getSelectData({
          apiName: 'collectionActionList',
          format: false,
        });
        this.listTypeInfo.templateList = await this.getSelectData({
          apiName: 'templateList',
          params: {},
          format: false,
        });
        this.listTypeInfo.crowdList = await this.getSelectData({
          apiName: 'crowdList',
          params: {},
          format: false,
        });
        this.isInit = true;
      },
      getUniqueId(item) {
        return item.id || item._id;
      },
      handleAdd() {
        const item = newActObj();
        this.acts.push(item);
        this.activeNames.push(this.getUniqueId(item));
      },
      handleRemove(index) {
        this.acts.splice(index, 1);
      },
      validate() {
        return Promise.all([...this.$refs.actItemRef.map((vm) => vm.formData.ref?.validate())]);
      },
    },
  };
</script>

<style lang="scss" scoped>
  ::v-deep.el-collapse {
    .el-collapse-item__content {
      padding-bottom: 0;
    }
    .el-collapse-item__header {
      height: 60px;
      line-height: 60px;
      flex-direction: row-reverse;
      font-size: 14px;
      font-weight: 600;
      .el-collapse-item__arrow {
        margin-left: 0;
      }
    }
  }
</style>
