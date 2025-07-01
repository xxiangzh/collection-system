import { useProjectList } from '@/hooks/event/useProject';
import api from './api';

export async function getProjectAssign({ accountNo, accountNoMap }) {
  const id = accountNoMap?.[accountNo]?.id;
  const [{ data = [] } = {}, { projectList }] = await Promise.all([id && api.baseApi(id, 'projectAssign'), useProjectList()]);
  const result = [];
  data.forEach((i) => {
    if (projectList[i.id] || projectList.find?.(({ value }) => value === i.id)) {
      result.push({ label: i.name, value: i.id });
    }
  });
  return result;
}
