<template>
  <transition-group name="fade-transform" tag="div" :class="['add-minus', className]">
    <div v-for="(item, index) in value" :key="maxLength + index">
      <div class="add-minus--item" :style="{ 'margin-bottom': marginBottom }">
        <div class="add-minus--item-top" :style="{ 'align-items': alignItems }">
          <slot v-if="index < maxLength" v-bind="{ row: item, index: index }"></slot>
          <div class="icons">
            <i
              v-if="index !== value.length - 1 || index > 0"
              @click="handleRemove(index)"
              class="el-icon-remove icon-class"
              :style="removeStyles"
            ></i>
            <i @click="handleEdit(item, index)">
              <svg-icon
                name="ic_edit"
                size="20"
                class="edit-icon"
                v-if="editIcon && (index !== value.length - 1 || (index > 0 && index < value.length - 1)) && !item[showEditField]"
              ></svg-icon>
            </i>
            <i
              v-if="index === value.length - 1"
              @click="handleAdd(index)"
              class="el-icon-circle-plus icon-class"
              :style="addStyles"
              :class="{ disabled: disabled || maxLength <= value.length }"
            >
            </i>
          </div>
        </div>
        <slot v-if="index < maxLength" v-bind="{ row: item, index: index }" name="below"></slot>
      </div>
    </div>
  </transition-group>
</template>

<script>
  export default {
    name: 'AddMinus',
    props: {
      value: {
        type: Array,
        default: () => [],
      },
      // 最大项目数
      maxLength: {
        type: Number,
        default: 100,
      },
      // 是否禁用
      disabled: {
        type: Boolean,
        default: false,
      },
      // 垂直方式布局
      alignItems: {
        type: String,
        default: 'center',
      },
      // 自定义样式类名
      className: {
        type: String,
        default: '',
      },
      marginBottom: {
        type: String,
        default: '18px',
      },
      // 显示编辑icon
      editIcon: {
        type: Boolean,
        default: false,
      },
      // 控制当在编辑的状态不显示编辑icon
      showEditField: {
        type: String,
        default: 'isEdit',
      },
      addStyles: {
        type: Object,
        default: () => {
          return {
            color: '#2D73DA',
          };
        },
      },
      removeStyles: {
        type: Object,
        default: () => {
          return {
            color: '#f55023',
          };
        },
      },
    },
    methods: {
      handleRemove(index) {
        this.$emit('remove', index);
      },
      handleEdit(row, index) {
        this.$emit('edit', row, index);
      },
      handleAdd() {
        this.$emit('add');
      },
    },
  };
</script>

<style lang="scss">
  .add-minus {
    &--item {
      margin-bottom: 10px;
      .el-form-item {
        margin-bottom: 0px;
      }
      &-top {
        position: relative;
      }
      &-top,
      .icons {
        display: flex;
      }
      .icons {
        position: absolute;
        left: 100%;
      }
    }
    .disabled {
      color: #ccc;
      pointer-events: none;
    }
    .icon-class {
      font-size: 20px;
      cursor: pointer;
      margin-left: 5px;
      vertical-align: middle;
    }
    .edit-icon {
      margin-left: 3px;
      margin-top: 2px;
      cursor: pointer;
    }
  }
</style>
