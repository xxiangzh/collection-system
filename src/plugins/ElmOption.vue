<template>
  <li
    @mouseenter="hoverItem"
    @click.stop="selectOptionClick"
    class="el-select-dropdown__item"
    v-show="visible"
    :class="{
      selected: itemSelected,
      'is-disabled': disabled || groupDisabled || limitReached,
      hover: hover,
    }"
  >
    <slot>
      <label class="el-checkbox" style="margin-right: 10px">
        <span class="el-checkbox__input" :class="{ 'is-checked': itemSelected }">
          <span class="el-checkbox__inner"></span>
        </span>
      </label>
      <span>{{ currentLabel }}</span>
    </slot>
  </li>
</template>

<script>
  import { Option } from 'element-ui';

  export default {
    extends: Option,
  };
</script>
