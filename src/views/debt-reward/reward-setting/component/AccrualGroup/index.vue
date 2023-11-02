<template>
  <el-collapse v-model="activeNames">
    <el-collapse-item :name="getUniqueId(item)" v-for="(item, index) in list" :key="getUniqueId(item)">
      <template slot="title">
        <div v-if="!disabled">
          <el-button @click.stop="handleRemove(index)" v-if="list.length > 1">删除</el-button>
          <el-button @click.stop="handleAdd" v-if="list.length - 1 === index">添加</el-button>
        </div>
        <span style="margin-right: auto">计提组{{ index + 1 }}</span>
      </template>
      <Item ref="itemRef" :itemData="item" :initListTypeInfo="allListTypeInfo" :disabled="disabled"></Item>
    </el-collapse-item>
  </el-collapse>
</template>

<script>
  import Item from './item.vue';

  const newObj = () => ({
    clearType: '1', // 奖励类别名称
    billMonthRange: -1, // 计费月份
    billMonth: null, // 月份
    billMonthArr: [], // 月份
    billTypeIdRange: 0, // 收费类别
    billTypeIdArr: [], // 收费类别
    penalInput: '违约金', // 违约金
    _id: Date.now(),
  });

  export default {
    components: { Item },
    props: {
      data: {
        type: Array,
        default: () => [],
      },
      disabled: {
        type: Boolean,
        default: false,
      },
      initListTypeInfo: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {
        list: [],
        listTypeInfo: {
          clearTypeList: [
            { label: '本金', value: '1' },
            { label: '违约金', value: '2' },
          ],
          rangeList: [
            { label: '早于', value: -1 },
            { label: '等于', value: 0 },
            { label: '晚于', value: 1 },
            { label: '范围于', value: 2 },
          ],
        },
        activeNames: [],
      };
    },
    computed: {
      allListTypeInfo() {
        return {
          ...this.initListTypeInfo,
          ...this.listTypeInfo,
        };
      },
    },
    watch: {
      data: {
        handler() {
          if (this.list !== this.data) {
            this.list = this.data;
            this.list.forEach((item) => {
              const obj = newObj();
              Object.keys(obj).forEach((key) => {
                if (!Object.prototype.hasOwnProperty.call(item, key)) {
                  item[key] = obj[key];
                }
              });
            });
            if (!this.list.length) {
              this.handleAdd();
            } else {
              this.activeNames = this.list.map(this.getUniqueId);
            }
          }
        },
        immediate: true,
      },
    },
    methods: {
      getUniqueId(item) {
        return item.id || item._id;
      },
      handleAdd() {
        const item = newObj();
        this.list.push(item);
        this.activeNames.push(this.getUniqueId(item));
      },
      handleRemove(index) {
        this.list.splice(index, 1);
      },
      validate() {
        return Promise.all([...this.$refs.itemRef.map((vm) => vm.formData.ref?.validate())]);
      },
    },
  };
</script>

<style lang="scss" scoped>
  ::v-deep.el-collapse {
    .el-collapse-item__wrap {
      border-bottom: none;
    }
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
