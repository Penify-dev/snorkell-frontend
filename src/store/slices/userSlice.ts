import { createAction, createAsyncThunk, createSlice, PrepareAction } from '@reduxjs/toolkit';
import { UserModel } from '@app/domain/UserModel';
import { persistUser, readUser } from '@app/services/localStorage.service';
import { reloadUserProfile, updateUserProfile } from '@app/api/user.api';
import { UserUpdateModel } from '@app/domain/UserUpdateModel';
import { AppDispatch } from '../store';

export interface UserState {
  user: UserModel | null;
}

const initialState: UserState = {
  user: readUser(),
};

export const setUser = createAction<PrepareAction<UserModel>>('user/setUser', (newUser) => {
  if (!newUser) {
    return {
      payload: null,
    };
  }
  persistUser(newUser);

  return {
    payload: newUser,
  };
});

export const fetchUserProfile = (user: UserModel | null) => async (dispatch: AppDispatch) => {
  try {
    if (!user) {
      return;
    }
    const data = await reloadUserProfile();
    if (data && JSON.stringify(data) !== JSON.stringify(user)) {
      dispatch(setUser(data));
    }
  } catch (err) {
    console.error(err);
  }
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(setUser, (state, action) => {
      state.user = action.payload;
    });
  },
});

export const doUpdateUserProfile = createAsyncThunk(
  'user/updateUserProfile',
  async (updateUserPayload: UserUpdateModel, { dispatch }) =>
    updateUserProfile(updateUserPayload).then((res) => {
      dispatch(setUser(res));
    }),
);

export default userSlice.reducer;
