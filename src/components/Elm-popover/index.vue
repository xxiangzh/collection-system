<template>
  <el-popover placement="top" :ref="`popover-${uniqueId}`" style="margin: 0 10px">
    <p class="popover-message">{{ message }}</p>
    <div class="popover-buttons">
      <el-button size="mini" type="text" @click="handleClose(uniqueId)">取消</el-button>
      <el-button type="primary" size="mini" @click="handleConfirm(uniqueId)">确定</el-button>
    </div>
    <el-button slot="reference" :type="buttonType" size="medium" v-bind="$attrs" v-on="$listeners">{{ buttonText }}</el-button>
  </el-popover>
</template>

<script>
  export default {
    name: 'ElmPopover',
    props: {
      message: {
        type: String,
        default: '此操作将删除该类别, 是否继续?',
      },
      uniqueId: {
        type: [String, Number],
        default: 0,
      },
      buttonText: {
        type: String,
        default: '删除',
      },
      buttonType: {
        type: String,
        default: 'delete',
      },
    },
    methods: {
      async handleConfirm(id) {
        await this.$emit('confirm');
        this.$refs[`popover-${id}`].doClose();
      },
      handleClose(id) {
        this.$refs[`popover-${id}`].doClose();
      },
    },
  };
</script>

<style lang="scss">
  .popover {
    &-message {
      color: #1b355a;
      // margin-bottom: 20px;
      max-width: 200px;
    }
    &-buttons {
      text-align: right;
    }
  }
</style>
