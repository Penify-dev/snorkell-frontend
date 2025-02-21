import httpApi from '@app/api/http.api';
import { UserModel } from '@app/domain/UserModel';
import { UserUpdateModel } from '@app/domain/UserUpdateModel';

export const updateUserProfile = (userPayload: UserUpdateModel): Promise<UserModel> =>{
  console.log(userPayload)
  if (!userPayload) {
    console.error('User payload is required');
    throw new Error('User payload is required');
  }
  return httpApi.put<UserModel>(`/v1/users`, { ...userPayload }).then(({ data }) => data);
}

export const reloadUserProfile = (): Promise<UserModel> => httpApi.get<UserModel>('v1/user').then(({ data }) => data);
