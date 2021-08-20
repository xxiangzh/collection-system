/**
 * Created by WebStorm.
 * User: nirongxu
 * Date: 2018/12/15
 * Description: 文件描述
 */
export default {
  install(Vue) {
    Vue.directive('roleBtn', {
      inserted: (el, binding) => {
        const roleArr = binding.value;
        const userRole = JSON.parse(localStorage.getItem('info')).role;
        if (roleArr && roleArr.indexOf(userRole) !== -1) {
          return false;
        } else {
          el.parentNode.removeChild(el);
        }
      },
    });
  },
};
