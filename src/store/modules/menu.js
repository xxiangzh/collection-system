import defaultSettings from 'configs/defaultSettings';
import Api from '@/api/user';
import router from '@/router';
import { getSystemId } from '@/utils/auth';
import { deepClone } from '@/utils/util';

function getFlatMenuData(tree) {
  const menus = [];
  function recurs(data) {
    data.forEach((i) => {
      menus.push(i);
      if (i.children) {
        recurs(i.children);
      }
    });
  }
  recurs(tree || []);
  return menus;
}

function getMenuPath(tree) {
  // 无需做权限path
  const menuObj = {};
  const paths = defaultSettings.globalRouteAuth;
  function recurs(data, firstLevel) {
    data.forEach((i) => {
      paths.push(i.path);
      menuObj[i.path] = {
        title: i.meta.title,
        code: i.code,
        resourceId: i.id,
        firstLevelResourceId: firstLevel?.id,
      };
      if (i.children) {
        recurs(i.children, i.parentId === 0 ? i : firstLevel);
      }
    });
  }
  recurs(tree || []);
  return { paths, menuObj };
}

function getshortTitles(tree) {
  // 无需做权限path
  const obj = {};
  function recurs(data) {
    data.forEach((i) => {
      if (i?.meta?.shortTitle) {
        obj[i.path] = i?.meta?.shortTitle;
      }
      if (i.children) {
        recurs(i.children);
      }
    });
  }
  recurs(tree || []);
  return obj;
}
// 删除按钮node
function deleteChildrenNode(menuData, type) {
  for (const v of menuData) {
    if (v.nodeType === type) {
      v.children ? (v.children = undefined) : v.children;
    } else {
      v.children ? deleteChildrenNode(v.children, type) : null;
    }
  }
  return menuData;
}

function entities(menuData) {
  let data = {
    title: defaultSettings.title,
    logoUrl: defaultSettings.logoUrl,
    children: [],
  };
  if (menuData && menuData.length) {
    const { title, icon, children } = menuData[0];
    data = {
      title: title || defaultSettings.title,
      logoUrl: icon || defaultSettings.logoUrl,
      children: children || [],
    };
  }
  return data;
}

const state = {
  buttonData: {},
  menuData: router.options.routes[0].children,
  menuPath: [],
  systemInfo: {
    title: defaultSettings.title,
    logoUrl: defaultSettings.logoUrl,
  },
  fullMenuData: [],
  flatMenuData: [],
  shortTitles: getshortTitles(router.options.routes[0].children),
  menuInfo: {},
};

const getters = {};

// actions
const actions = {
  /**
   * 获取菜单按钮权限
   */
  async getAuth({ dispatch }) {
    await dispatch('getMenuData');
    await dispatch('getBtnAuth');
  },

  /**
   * 获取菜单权限
   * @appId 应用id
   */
  async getMenuData({ commit }) {
    return new Promise(async (resolve, reject) => {
      try {
        const { data } = await Api.menuData({ appId: getSystemId() });
        commit('SET_FULL_MENU_DATA', deepClone(data[0].children));
        commit('SET_FLAT_MENU_DATA', getFlatMenuData(deepClone(data[0].children))); // 平铺的菜单权限
        const { title, logoUrl, children } = entities(data);
        const menuData = deleteChildrenNode(children, 'MENU'); // 菜单数据
        const { paths: menuPath, menuObj } = getMenuPath(children); // 菜单权限
        commit('SET_MENU_DATA', menuData);
        commit('SET_MENU_PATH_DATA', menuPath);
        commit('SET_MENU_INFO', menuObj);
        // 系统详细信息
        commit('SET_SYSTEM_INFO', {
          title,
          logoUrl,
        });

        resolve(true);
      } catch (error) {
        reject(error);
      }
    });
  },

  /**
   * 获取按钮权限
   * @appId 应用id
   */
  async getBtnAuth({ commit }) {
    try {
      const { data } = await Api.buttonAuthByApp({ appId: getSystemId() });
      commit('SET_BUTTON_DATA', {
        ...data,
        // '/receivable/basic': {
        //   button: [
        //     ...data['/receivable/basic'].button,
        //     ...data['/charge/detail'].button.filter((i) => ['CANCEL', 'RED', 'CANCEL_RED'].includes(i)),
        //     ...data['/charge/receipt/list'].button.filter((i) => ['PREVIEW'].includes(i)),
        //   ],
        // },
      });
    } catch (error) {
      console.log('按钮权限：', error);
    }
  },
};

// mutations
const mutations = {
  SET_BUTTON_DATA(state, payload) {
    state.buttonData = payload;
  },
  SET_MENU_DATA(state, payload) {
    state.menuData = payload;
  },
  SET_MENU_PATH_DATA(state, payload) {
    state.menuPath = payload;
  },
  SET_MENU_INFO(state, payload) {
    state.menuInfo = payload;
  },
  SET_SYSTEM_INFO(state, payload) {
    document.title = payload.title;
    state.systemInfo = payload;
  },
  SET_FULL_MENU_DATA(state, payload) {
    state.fullMenuData = payload;
  },
  SET_FLAT_MENU_DATA(state, payload) {
    state.flatMenuData = payload;
  },
};

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations,
};
