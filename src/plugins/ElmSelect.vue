<template>
  <div
    class="el-select"
    :class="[selectSize ? 'el-select--' + selectSize : '']"
    @click.stop="toggleMenu"
    v-clickoutside="handleClose"
  >
    <div class="el-select__tags" v-if="multiple" ref="tags" :style="{ 'max-width': inputWidth - 32 + 'px', width: '100%' }">
      <span>
        <el-tag
          v-if="collapseTags && selected.length && isMultipleAllSelected"
          :closable="true"
          :size="collapseTagSize"
          type="info"
          @close="allSelectedClick(false)"
          disable-transitions
        >
          <span class="el-select__tags-text">全部</span>
        </el-tag>
      </span>
      <span v-if="collapseTags && selected.length && !isMultipleAllSelected">
        <el-tag
          :closable="!selectDisabled"
          :size="collapseTagSize"
          :hit="selected[0].hitState"
          type="info"
          @close="allSelectedClick(false)"
          disable-transitions
          :style="{ maxWidth: tagMaxWidth }"
        >
          <span class="el-select__tags-text">{{ selected[0].currentLabel }}</span>
        </el-tag>
        <el-tag v-if="selected.length > 1" :closable="false" :size="collapseTagSize" type="info" disable-transitions>
          <span class="el-select__tags-text">...</span>
        </el-tag>
      </span>
      <transition-group @after-leave="resetInputHeight" v-if="!collapseTags">
        <el-tag
          v-for="item in selected"
          :key="getValueKey(item)"
          :closable="!selectDisabled"
          :size="collapseTagSize"
          :hit="item.hitState"
          type="info"
          @close="deleteTag($event, item)"
          disable-transitions
        >
          <span class="el-select__tags-text">{{ item.currentLabel }}</span>
        </el-tag>
      </transition-group>

      <input
        type="text"
        class="el-select__input"
        :class="[selectSize ? `is-${selectSize}` : '']"
        :disabled="selectDisabled"
        :autocomplete="autoComplete || autocomplete"
        @focus="handleFocus"
        @blur="softFocus = false"
        @keyup="managePlaceholder"
        @keydown="resetInputState"
        @keydown.down.prevent="handleNavigate('next')"
        @keydown.up.prevent="handleNavigate('prev')"
        @keydown.enter.prevent="selectOption"
        @keydown.esc.stop.prevent="visible = false"
        @keydown.delete="deletePrevTag"
        @keydown.tab="visible = false"
        @compositionstart="handleComposition"
        @compositionupdate="handleComposition"
        @compositionend="handleComposition"
        v-model="query"
        @input="debouncedQueryChange"
        v-if="filterable"
        :style="{ 'flex-grow': '1', width: inputLength / (inputWidth - 32) + '%', 'max-width': inputWidth - 42 + 'px' }"
        ref="input"
      />
    </div>
    <el-input
      ref="reference"
      v-model="selectedLabel"
      type="text"
      :placeholder="currentPlaceholder"
      :name="name"
      :id="id"
      :autocomplete="autoComplete || autocomplete"
      :size="selectSize"
      :disabled="selectDisabled"
      :readonly="readonly"
      :validate-event="false"
      :class="{ 'is-focus': visible }"
      :tabindex="multiple && filterable ? '-1' : null"
      @focus="handleFocus"
      @blur="handleBlur"
      @input="debouncedOnInputChange"
      @keydown.native.down.stop.prevent="handleNavigate('next')"
      @keydown.native.up.stop.prevent="handleNavigate('prev')"
      @keydown.native.enter.prevent="selectOption"
      @keydown.native.esc.stop.prevent="visible = false"
      @keydown.native.tab="visible = false"
      @compositionstart="handleComposition"
      @compositionupdate="handleComposition"
      @compositionend="handleComposition"
      @mouseenter.native="inputHovering = true"
      @mouseleave.native="inputHovering = false"
    >
      <template slot="prefix" v-if="$slots.prefix">
        <slot name="prefix"></slot>
      </template>
      <template slot="suffix">
        <i v-show="!showClose" :class="['el-select__caret', 'el-input__icon', 'el-icon-' + iconClass]"></i>
        <i v-if="showClose" class="el-select__caret el-input__icon el-icon-circle-close" @click="handleClearClick"></i>
      </template>
    </el-input>
    <transition name="el-zoom-in-top" @before-enter="handleMenuEnter" @after-leave="doDestroy">
      <el-select-menu ref="popper" :append-to-body="popperAppendToBody" v-show="visible && emptyText !== false">
        <el-scrollbar
          tag="ul"
          wrap-class="el-select-dropdown__wrap"
          view-class="el-select-dropdown__list"
          ref="scrollbar"
          :class="{ 'is-empty': !allowCreate && query && filteredOptionsCount === 0 }"
          v-show="options.length > 0 && !loading"
        >
          <li
            v-if="multiple && !(emptyText && (!allowCreate || loading || (allowCreate && options.length === 0)))"
            class="el-select-dropdown__item"
            :class="{ selected: isMultipleAllVisibleSelected }"
            @click="allSelectedClick(!isMultipleAllVisibleSelected, true)"
          >
            <label class="el-checkbox" style="margin-right: 10px">
              <span class="el-checkbox__input" :class="{ 'is-checked': isMultipleAllVisibleSelected }">
                <span class="el-checkbox__inner"></span>
              </span>
            </label>
            <span>全选</span>
          </li>
          <el-option :value="query" created v-if="showNewOption"> </el-option>
          <slot></slot>
        </el-scrollbar>
        <template v-if="emptyText && (!allowCreate || loading || (allowCreate && options.length === 0))">
          <slot name="empty" v-if="$slots.empty"></slot>
          <p class="el-select-dropdown__empty" v-else>
            {{ emptyText }}
          </p>
        </template>
      </el-select-menu>
    </transition>
  </div>
</template>

<script>
  import { Select } from 'element-ui';

  export default {
    extends: Select,
    props: {
      reserveKeyword: {
        type: Boolean,
        default: true,
      },
      tagMaxWidth: String,
    },
    computed: {
      isMultipleAllSelected() {
        return this.options.every((option) => option.itemSelected || option.disabled || option.groupDisabled);
      },
      isMultipleAllVisibleSelected() {
        return this.options.every((option) => option.itemSelected || option.disabled || option.groupDisabled || !option.visible);
      },
    },
    methods: {
      allSelectedClick(selected, focus = false) {
        // const originValue = (this.value || []).slice();
        const value = [];

        this.options.forEach((option) => {
          if (!option.visible || option.disabled || option.groupDisabled) {
            // if (originValue.includes(option.value)) {
            //   value.push(option.value);
            // }
            return;
          }
          if (selected) {
            if (this.multipleLimit <= 0 || value.length < this.multipleLimit) {
              value.push(option.value);
            }
          }
        });

        this.$emit('input', value);
        this.emitChange(value);

        if (this.filterable && focus) this.$refs.input.focus();
      },
    },
  };
</script>
<style lang="scss" scoped>
  .el-select-dropdown::v-deep {
    .el-select-dropdown__item > .el-checkbox {
      display: none;
    }
    &.is-multiple {
      .el-select-dropdown__item.selected::after {
        display: none;
      }
      .el-select-dropdown__list > .el-checkbox {
        display: none;
      }
      .el-select-dropdown__item > .el-checkbox {
        display: inline-block;
      }
    }
  }
</style>
