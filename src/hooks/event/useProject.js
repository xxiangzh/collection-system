import { getRouteStore } from '@/store';

export async function useProjectList(params) {
  const store = getRouteStore();
  return new Promise(async (resolve, reject) => {
    try {
      await store.dispatch(`project/getProjectList`, params);
      const storeData = {
        projectId:
          store.state.project.projectId || (sessionStorage.getItem('projectId') ? sessionStorage.getItem('projectId') / 1 : ''),
        projectName: store.state.project.projectName || sessionStorage.getItem('projectName'),
        projectList: store.state.project.projectList,
      };
      resolve(storeData);
    } catch (error) {
      reject(error);
    }
  });
}

export function useProject(key, projectId) {
  const store = getRouteStore();
  if (key === 'set') {
    store.commit(`project/SET_PROJECT_ID`, projectId);
    store.commit(`project/SET_PROJECT_NAME`, store.state.project.projectList[projectId]?.label || '');
  }
  return {
    projectId:
      store.state.project.projectId || (sessionStorage.getItem('projectId') ? sessionStorage.getItem('projectId') / 1 : ''),
    projectName: store.state.project.projectName || sessionStorage.getItem('projectName'),
  };
}
