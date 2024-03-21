import httpApi from '@app/api/http.api';
import { UserModel } from '@app/domain/UserModel';

export const updateUserProfile = (userPayload: UserModel): Promise<UserModel> =>
  httpApi.put<UserModel>(`/v1/users`, { ...userPayload }).then(({ data }) => data);

export const reloadUserProfile = (): Promise<UserModel> => httpApi.get<UserModel>('v1/user').then(({ data }) => data);
