<template>
  <el-dialog
    title="模板预览"
    lock-scroll
    class="normal-dialog"
    width="1200px"
    :visible.sync="visible"
    @close="$emit('input', false)"
  >
    <print-template :htmlData="htmlContent" isPreview></print-template>
  </el-dialog>
</template>

<script>
  import PrintTemplate from '@/components/PrintTemplate/index.vue';

  export default {
    name: 'DialogForm',
    components: {
      PrintTemplate,
    },
    props: {
      htmlContent: {
        type: String,
        default: '',
      },
    },
    data() {
      return {
        visible: true,
      };
    },
    mounted() {},
    methods: {},
  };
</script>

<style scoped></style>
