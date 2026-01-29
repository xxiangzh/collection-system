import Vue from 'vue';
// main仅引入常用组件，如想引入其他的组件，请在组件里进行引入注册
import {
  Input,
  InputNumber,
  Select,
  Option,
  Button,
  Form,
  FormItem,
  Loading,
  Message,
  MessageBox,
  Table,
  Pagination,
  TableColumn,
  Link,
  Dialog,
  Row,
  Radio,
  RadioButton,
  Col,
  DatePicker,
  TimePicker,
  Switch,
  Divider,
  Checkbox,
  Cascader,
  ButtonGroup,
  Upload,
  Empty,
  Popover,
  Image,
  Progress,
  Tabs,
  TabPane,
  Tree,
  Dropdown,
  DropdownMenu,
  DropdownItem,
  Collapse,
  CollapseItem,
  RadioGroup,
  Tooltip,
  CheckboxGroup,
  Transfer,
  Autocomplete,
  Badge,
  Steps,
  Step,
} from 'element-ui';
import ElmButtons from './ElmButtons/main.vue';

Vue.prototype.$ELEMENT = { size: 'small', zIndex: 3000 };

Vue.component('ElmButtons', ElmButtons);

Vue.use(Input);
Vue.use(InputNumber);
Vue.use(Select);
Vue.use(Option);
Vue.use(Button);
Vue.use(Form);
Vue.use(FormItem);
Vue.use(Table);
Vue.use(Pagination);
Vue.use(TableColumn);
Vue.use(Link);
Vue.use(Dialog);
Vue.use(Row);
Vue.use(Radio);
Vue.use(RadioButton);
Vue.use(Col);
Vue.use(DatePicker);
Vue.use(TimePicker);
Vue.use(Switch);
Vue.use(Divider);
Vue.use(Checkbox);
Vue.use(Cascader);
Vue.use(ButtonGroup);
Vue.use(Upload);
Vue.use(Loading);
Vue.use(Empty);
Vue.use(Popover);
Vue.use(Image);
Vue.use(Progress);
Vue.use(Tabs);
Vue.use(TabPane);
Vue.use(Tree);
Vue.use(Dropdown);
Vue.use(DropdownMenu);
Vue.use(DropdownItem);
Vue.use(Collapse);
Vue.use(CollapseItem);
Vue.use(RadioGroup);
Vue.use(Tooltip);
Vue.use(CheckboxGroup);
Vue.use(Transfer);
Vue.use(Autocomplete);
Vue.use(Badge);
Vue.use(Steps);
Vue.use(Step);

let messageInstance = null;
let timeout;
['error', 'success', 'info', 'warning'].forEach((type) => {
  const fn = Message[type];
  Message[type] = function (...rest) {
    const message = rest[0]?.message || rest[0];
    if (!messageInstance || messageInstance.message !== message) {
      timeout && clearTimeout(timeout);
      messageInstance = fn.apply(this, rest);
      timeout = setTimeout(() => {
        messageInstance = null;
      }, 3000);
    }
    return messageInstance;
  };
});

Vue.prototype.$message = Message;
Vue.prototype.$confirm = MessageBox.confirm;
Vue.prototype.$alert = MessageBox.alert;

Dialog.props.closeOnClickModal.default = false;
Select.props.filterable.default = true;
InputNumber.props.max.default = 99999999;

const loadingBind = Vue.options.directives.loading.bind;
Vue.options.directives.loading.bind = function (el, binding, vnode) {
  if (!el.getAttribute('element-loading-text')) {
    el.setAttribute('element-loading-text', '加载中，请稍候');
  }
  return loadingBind.call(this, el, binding, vnode);
};

const loadingService = Loading.service;
// eslint-disable-next-line no-multi-assign
Loading.service = Vue.prototype.$loading = function (options = {}) {
  if (!options.text || options.text === '拼命加载中') {
    options.text = '加载中，请稍候';
  }
  return loadingService.call(this, options);
};
