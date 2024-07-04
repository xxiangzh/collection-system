/**
 * Created by WebStorm.
 * User: nirongxu
 * Date: 2018/12/15
 * Description: 文件描述
 */
import { getRouteStore } from '@/store';
import router from '@/router';
import directivesEnum from '@/enums/directivesEnum.js';

const isLocalhost = import.meta.env.VITE_MODE_API_KEY === 'localhost';

export function hasPermission(btnCode) {
  if (!btnCode || isLocalhost) return true;
  const store = getRouteStore();
  const btnArr = store.state.menu?.buttonData?.[store.state.useRoute?.path ?? router.currentRoute.path]?.button || [];
  return !!(btnArr && btnArr.length && btnArr.includes(btnCode));
}

export function hasMenuPermission(menuPath) {
  if (!menuPath || isLocalhost) return true;
  const store = getRouteStore();
  const menuArr = store.state.menu?.flatMenuData || [];
  return !!(menuArr && menuArr.length && menuArr.find((menu) => menu.path === menuPath));
}

export default {
  install(Vue) {
    // 单个按钮上增加指令进行权限控制
    Vue.directive('permission', {
      inserted: (el, binding) => {
        const btnCode = binding.value;
        if (!btnCode || isLocalhost) return true;
        // 如果没有权限，移除该按钮
        const isPermit = hasPermission(btnCode);
        !isPermit && el.parentNode.removeChild(el);
        return !isPermit;
      },
    });
  },
  // 处理批量按钮的权限数据，返回当前有权限的按钮集合
  getPermissionBtn(arr) {
    // 这里的arr既可以是directivesEnum里面对应的key值集合，也可以是value集合
    if (isLocalhost) return arr;
    return arr.filter((i) => hasPermission(directivesEnum[i]?.directives[0].value || i));
  },
};
