import Vue from 'vue';
// ele二次封装
import ElmUi, { operationLog } from '@poly/elm-ui';
import { renderWithQiankun, qiankunWindow } from 'vite-plugin-qiankun/dist/helper';

// 数字加减乘除等：加 plus、减 minus、乘 times、除 div
import Big from 'big.js';
import directive from '@/directives/button';
// 防止二次点击
import preventReClick from './directives/preventReClick';
// 数字小数输入限制
import inputLimit from './directives/inputLimit';
// 表格右侧操作项，超出就展开更多
import { TableHandleMore } from './components/TableHandleMore/index.jsx';

import App from './App.vue';
import router from './router';
import store from './store';

// 全局注册element常用组件
import './plugins/elem-ui';
import './plugins/vxe-table';
import '@poly/elm-ui/lib/elm-ui.css';
import 'element-ui/lib/theme-chalk/icon.css';

// 全局样式
import './styles/index.scss';

// Register icon Sprite
import 'virtual:svg-icons-register';
import globalEnums from './enums/globalEnum.js';
import directivesEnum from './enums/directivesEnum.js';
// 全局路由拦截器
import '@/router/beforeEach.global';
import RouterkeepAlive from './plugins/keep-alive';
import CommonDialog from './plugins/CommonDialog/main.vue';
import CommonDialogFooter from './plugins/CommonDialog/footer.vue';

import { receiptDes } from './enums/commonEnum.js';

import Message from '@/layouts/components/AppHeader/message.vue';
import approveConfigs from '@/configs/approveConfigs';

// eslint-disable-next-line no-multi-assign
Vue.$receiptDes = Vue.prototype.$receiptDes = receiptDes;

Vue.prototype.$operationLog = operationLog;
operationLog.setConfigs(approveConfigs);
Vue.use(ElmUi);
Vue.component(
  'ElmTreeSelect',
  ElmUi.ElmTreeSelect.extend({
    methods: {
      initData() {
        const TreeSelectRef = this.$refs.selectTree;
        if (this.value) {
          this.defaultExpandedKey = this.value.toString().split(',');
          if (!this.showCheckbox) {
            // 设置默认选中
            TreeSelectRef.setCurrentKey(this.value);
            this.labelText = TreeSelectRef.getCurrentKey() && TreeSelectRef.getCurrentNode()[this.defaultProps.label];
          } else {
            // 设置默认选中
            TreeSelectRef.setCheckedKeys(this.value.toString().split(','));
            const textArr = [];
            TreeSelectRef.getCheckedNodes().forEach((item) => {
              return textArr.push(item[this.defaultProps.label]);
            });
            this.labelText = textArr.join(',');
          }
        } else {
          this.labelText = '';
          this.clearSelected();
        }
      },
      handleNodeChecked(node, keys) {
        const checkValue = keys.checkedKeys.join(',');
        this.$emit('input', checkValue).$emit('change', checkValue, node);
        const labelArr = [];
        keys.checkedNodes.forEach((item) => {
          return labelArr.push(item[this.defaultProps.label]);
        });
        this.labelText = labelArr.join(',');
      },
      async handleNodeClick(node) {
        if (node.disabled || this.showCheckbox) return false;
        const selectRef = this.$refs.select;
        this.labelText = node[this.defaultProps.label];
        const clickValue = node[this.defaultProps.value];
        await this.$emit('input', clickValue).$emit('change', clickValue, node);
        // 关闭select下拉框
        if (this.autoColse) {
          selectRef.toggleMenu();
        }
      },
      handleFilter(val) {
        const selectProps = this.$refs.select;
        const treeProps = this.$refs.selectTree;
        if (selectProps?.filterable) {
          treeProps.filter(val || null);
        }
      },
      clearSelected() {
        const treeProps = this.$refs.selectTree;
        if (this.showCheckbox) {
          treeProps?.setCheckedKeys([]);
        } else {
          treeProps?.setCurrentKey(null);
        }
      },
    },
  })
);
ElmUi.ElmDialog.props.closeOnClickModal.default = false;
ElmUi.ElmDialog.props.closeOnPressEscape.default = false;
Vue.component('ElDialog', ElmUi.ElmDialog);
Vue.component('router-keep-alive', RouterkeepAlive);
Vue.use(preventReClick);
Vue.use(inputLimit);
Vue.prototype.GLOBAL = globalEnums; // 全局数据
Vue.prototype.directives = directivesEnum; // 自定义指令
Vue.prototype.Big = function (num) {
  return Big(Number(num) ? num : 0);
}; // 数字加减乘除等
Vue.prototype.getPermissionBtn = directive.getPermissionBtn;
Vue.prototype.TableHandleMore = TableHandleMore;
Vue.prototype.$findItem = function (data, key) {
  return data.find((item) => item.value === key);
};
Vue.component('CommonDialogFooter', CommonDialogFooter);
let curDialog = null;
Vue.prototype.$showDialog = function (contentComponent, props, options = {}) {
  const vm = new (Vue.extend(CommonDialog))({
    ...options,
    router,
    store,
    propsData: {
      ...props,
    },
    data: {
      contentComponent,
    },
  });
  vm.$mount();
  curDialog = vm;
  return vm;
};
Vue.prototype.$closeDialog = function () {
  curDialog?.handleClose();
  curDialog = null;
};

ElmUi.ElmPagination.options.props.pageSizes.default = () => globalEnums.pageSizes;
directive.install(Vue);

let app;
let parentActions;
async function render(props) {
  const { container, renderMessage } = props;
  if (renderMessage) {
    await store.dispatch(`user/getUserInfo`);
    return new Vue({
      store,
      render: (h) => h('div', { attrs: { id: 'app' } }, [h(Message)]),
    }).$mount(container ? container.querySelector('#app') : '#app');
  }

  parentActions = props.parentActions;
  parentActions?.setGlobalState({
    router,
    routers: {
      [props.name]: router,
    },
  });

  app = new Vue({
    router,
    store,
    render: (h) => h(App),
  }).$mount(container ? container.querySelector('#app') : '#app');

  window.sfApp = app;
}

// some code
renderWithQiankun({
  mount(props) {
    console.log('mount');
    Vue.prototype.$mainBus = props.bus;
    render(props);
    props.setTheme({ color: '#2D73DA', bgColor: 'rgba(45,115,218,0.1)' });
  },
  bootstrap() {
    console.log('bootstrap');
  },
  unmount(props) {
    console.log('unmount', props, app);
    app.$destroy();
    app.$el.innerHTML = '';
    app = null;
    router.inited = false;
    parentActions?.setGlobalState({
      router: null,
    });
  },
  update(props) {
    console.log('system app update', props);
    // console.log(props)
  },
});

if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
  render({});
} else {
  const open = window.open;
  window.open = function (...rest) {
    const domainPrefix = import.meta.env.VITE_PUBLIC_PATH; // 替换为你的域名前缀

    try {
      // 尝试创建一个新的 URL 对象
      const fullUrl = new URL(rest[0]);

      // 如果 URL 已经有完整的协议和主机名，则直接使用
      if (fullUrl.protocol && fullUrl.hostname) {
        open(...rest);
        return;
      }
    } catch (e) {
      // 如果 URL 不完整，则尝试将其与域名前缀组合
    }

    // 组合域名前缀和相对路径
    if (domainPrefix) {
      const url = rest[0];
      rest[0] = `${domainPrefix}${domainPrefix.endsWith('/') ? '' : '/'}${url.replace(/^\//, '')}`;
    }
    open(...rest);
  };
}
