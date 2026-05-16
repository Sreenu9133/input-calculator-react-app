import { configureStore } from "@reduxjs/toolkit";
import CalculatorSlice from "../CalculatorSlice"

export const store = configureStore({
    reducer: {
        calculator: CalculatorSlice,
    },
});