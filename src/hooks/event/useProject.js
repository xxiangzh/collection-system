import store from '@/store';

export async function useProjectList(params) {
  return new Promise(async (resolve, reject) => {
    try {
      await store.dispatch(`project/getProjectList`, params);
      const storeData = {
        projectId: sessionStorage.getItem('projectId') ? sessionStorage.getItem('projectId') / 1 : store.state.project.projectId,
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
  if (key === 'set') {
    store.commit(`project/SET_PROJECT_ID`, projectId);
    store.commit(`project/SET_PROJECT_NAME`, store.state.project.projectList[projectId]?.label || '');
  }
  return {
    projectId: sessionStorage.getItem('projectId') ? sessionStorage.getItem('projectId') / 1 : store.state.project.projectId,
    projectName: store.state.project.projectName || sessionStorage.getItem('projectName'),
  };
}
