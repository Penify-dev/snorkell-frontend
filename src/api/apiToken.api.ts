import { Priority } from '@app/constants/enums/priorities';
import httpApi from './http.api';

export interface Tag {
  value: string;
  priority: Priority;
}

export interface ApiTableRow {
  id: number;
  key: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Pagination {
  current?: number;
  pageSize?: number;
  total?: number;
}

export interface ApiTableData {
  data: ApiTableRow[];
  pagination: Pagination;
}

export interface TreeTableRow extends ApiTableRow {
  children?: TreeTableRow[];
}

export interface TreeTableData extends ApiTableData {
  data: TreeTableRow[];
}

export interface EditableTableData extends ApiTableData {
  data: ApiTableRow[];
}

export const getAllApiToken = (): Promise<ApiTableRow[]> =>
  httpApi.get<ApiTableRow[]>('/v1/apiToken/get/all').then(({ data }) => data);

export const createApiToken = (): Promise<ApiTableRow> =>
  httpApi.get<ApiTableRow>('/v1/apiToken/create').then(({ data }) => data);

export const deleteApiToken = (id: number): Promise<Record<string, string>> =>
  httpApi.get<Record<string, string>>(`/v1/apiToken/${id}/delete`).then(({ data }) => data);

export const toggleApiToken = (id: number): Promise<Record<string, string>> =>
  httpApi.get<Record<string, string>>(`/v1/apiToken/${id}/toggle`).then(({ data }) => data);

export const getApiTableData = (pagination: Pagination): Promise<ApiTableData> => {
  return new Promise((res) => {
    const noPrevData: ApiTableRow = {
      id: -1,
      key: "No API key found, please click on 'Create' button to generate one.",
      createdAt: new Date(),
      isActive: false,
      updatedAt: new Date(),
    };

    const addFirstEntry: ApiTableRow = {
      id: -1,
      key: "Please click on 'Create' button to generate one.",
      createdAt: new Date(),
      isActive: false,
      updatedAt: new Date(),
    };

    getAllApiToken()
      .then((resp) => {
        if (resp.length === 0) {
          resp.push(noPrevData);
        } else {
          ///
          resp.unshift(addFirstEntry);
        }

        res({
          data: resp,
          pagination: { ...pagination, total: resp.length },
        });
      })
      .catch((err) => {
        console.error('Error fetching API tokens: ', err);
      });
  });
};
