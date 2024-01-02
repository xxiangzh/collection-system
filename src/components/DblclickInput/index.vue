<template>
  <el-input
    ref="input"
    v-if="type === 'input'"
    v-bind="$attrs"
    v-on="$listeners"
    :value="inputValue"
    @blur="handleBlur"
    @keyup.native.enter="handleEnter"
    v-inputLimit="inputLimit ? inputLimit : false"
  ></el-input>
  <div class="el-input dblclick-input" v-else @dblclick="dblclick" :class="groupClass">
    {{ !isEmpty ? inputValue : '双击进入编辑' }}
  </div>
</template>

<script>
  export default {
    name: 'DblclickInput',
    props: {
      value: [String, Number],
      fillValue: [String, Number],
      group: String,
      inputLimit: Object,
    },
    data() {
      return {
        type: '',
      };
    },
    computed: {
      inputValue: {
        get() {
          return this.value;
        },
        set(val) {
          this.$emit('input', val);
        },
      },
      isEmpty() {
        return this.inputValue == null || this.inputValue === '';
      },
      groupClass() {
        return `dblclick-group__${this.group || 'default'}`;
      },
    },
    methods: {
      dblclick() {
        this.type = 'input';
        if (this.isEmpty && this.fillValue != null) {
          this.$emit('input', this.fillValue);
        }
        this.$nextTick(() => {
          this.$refs.input?.focus();
        });
      },
      handleBlur() {
        this.type = '';
      },
      handleEnter() {
        this.handleBlur();
        this.$nextTick(() => {
          const group = Array.from(document.getElementsByClassName(this.groupClass));
          const nextVm = group[group.indexOf(this.$el) + 1]?.__vue__;
          if (nextVm && nextVm !== this) {
            nextVm.dblclick();
          }
        });
      },
    },
  };
</script>

<style scoped lang="scss">
  .dblclick-input {
    border: 1px solid transparent;
    user-select: none;
    cursor: text;
    // height: 32px;
    // line-height: 32px;
    // padding: 0 15px;
    // &:hover {
    //   border: 1px solid #eee;
    // }
  }
</style>
