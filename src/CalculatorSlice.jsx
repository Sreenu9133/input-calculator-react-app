import { createSlice } from "@reduxjs/toolkit";

const CalculatorSlice = createSlice({
    name: "calculator",
    initialState: {
        num1: '',
        num2: '',
        result: 0
    },
    reducers: {
        setNum1: (state, action) => {
            state.num1 = action.payload;
        },
        setNum2: (state, action) => {
            state.num2 = action.payload;
        },
        addition: (state) => {
            state.result = parseFloat(state.num1 || 0) + parseFloat(state.num2 || 0);
        },
        subtraction: (state) => {
            state.result = parseFloat(state.num1 || 0) - parseFloat(state.num2 || 0);
        },
        multiplication: (state) => {
            state.result = parseFloat(state.num1 || 0) * parseFloat(state.num2 || 0);
        },
        division: (state) => {
            const n2 = parseFloat(state.num2 || 0);
            state.result = n2 === 0 ? "Cannot divide by zero" : parseFloat(state.num1 || 0) / n2;
        },
        clearFields: (state) => {
            state.num1 = '';
            state.num2 = '';
            state.result = 0;
        },
    },
});

export const {
    setNum1,
    setNum2,
    addition,
    subtraction,
    multiplication,
    division,
    clearFields
} = CalculatorSlice.actions;

export default CalculatorSlice.reducer;