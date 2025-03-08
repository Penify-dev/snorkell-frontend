import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type CurrencyType = 'USD' | 'INR';

interface CurrencyState {
  currency: CurrencyType;
}

const initialState: CurrencyState = {
  currency: 'USD',
};

export const currencySlice = createSlice({
  name: 'currency',
  initialState,
  reducers: {
    setCurrency: (state, action: PayloadAction<CurrencyType>) => {
      state.currency = action.payload;
    },
  },
});

export const { setCurrency } = currencySlice.actions;

export default currencySlice.reducer;
