import { httpApi } from '@app/api/http.api';
import { UserModel } from '@app/domain/UserModel';

/**
 * Updates the user profile with the provided user payload.
 * 
 * @param userPayload The user payload to update the profile.
 * @returns A Promise that resolves to the updated user profile.
 * @throws Throws an error if the update operation fails.
 */
export const updateUserProfile = (userPayload: UserModel): Promise<UserModel> => {
  
  console.log(userPayload, 'userPayload');
  console.log(userPayload.id, 'userPayload-id');
  const response = httpApi.put<UserModel>(`/v1/users`, { ...userPayload }).then(({ data }) => {
    console.log(response, 'response');
    return data;
  });
  // console.log
  return response;
};

export const reloadUserProfile = (): Promise<UserModel> => httpApi.get<UserModel>('v1/user').then(({ data }) => data);
