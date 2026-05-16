import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { 
    setNum1, 
    setNum2, 
    addition, 
    subtraction, 
    multiplication, 
    division, 
    clearFields 
} from "./CalculatorSlice";

const Display = () => {
    const dispatch = useDispatch();
    const { num1, num2, result } = useSelector((state) => state.calculator);
    const [localResult, setLocalResult] = useState(0);

    useEffect(() => {
        setLocalResult(result);
    }, [result]);

    return (
        <div style={styles.bodyWrapper}>
            <div style={styles.calculatorCard}>
                <h2 style={styles.title}>Redux Calculator</h2>
                
                <div style={styles.inputContainer}>
                    <input 
                        type="number" 
                        placeholder="First Number" 
                        value={num1} 
                        onChange={(e) => dispatch(setNum1(e.target.value))} 
                        style={styles.inputField}
                    />
                    <input 
                        type="number" 
                        placeholder="Second Number" 
                        value={num2} 
                        onChange={(e) => dispatch(setNum2(e.target.value))} 
                        style={styles.inputField}
                    />
                </div>

                <div style={styles.btnGrid}>
                    <button onClick={() => dispatch(addition())} style={styles.opBtn}>+</button>
                    <button onClick={() => dispatch(subtraction())} style={styles.opBtn}>-</button>
                    <button onClick={() => dispatch(multiplication())} style={styles.opBtn}>×</button>
                    <button onClick={() => dispatch(division())} style={styles.opBtn}>÷</button>
                </div>

                <button onClick={() => dispatch(clearFields())} style={styles.clearBtn}>
                    Clear Fields
                </button>

                <div style={styles.resultBox}>
                    <span style={styles.resultLabel}>Calculated Result</span>
                    <h1 style={styles.resultValue}>{localResult}</h1>
                </div>
            </div>
        </div>
    );
};

const styles = {
    bodyWrapper: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    width: '100vw',
    backgroundColor: '#0f172a', 
    margin: 0,
    padding: 0,
    fontFamily: "'Segoe UI', Roboto, sans-serif",
    position: 'absolute', 
    top: 0,
    left: 0,
    boxSizing: 'border-box'
},
    calculatorCard: {
        width: '380px',
        padding: '30px',
        borderRadius: '24px',
        backgroundColor: '#1e293b', 
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2)',
        border: '1px solid #334155',
        textAlign: 'center'
    },
    title: {
        color: '#f8fafc',
        fontSize: '24px',
        fontWeight: '600',
        marginTop: 0,
        marginBottom: '25px',
        letterSpacing: '0.5px'
    },
    inputContainer: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        marginBottom: '20px'
    },
    inputField: {
        padding: '14px 16px',
        fontSize: '16px',
        borderRadius: '12px',
        border: '2px solid #334155',
        backgroundColor: '#0f172a',
        color: '#f8fafc',
        outline: 'none',
        transition: 'border-color 0.2s',
    },
    btnGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '12px',
        marginBottom: '14px'
    },
    opBtn: {
        padding: '16px',
        fontSize: '22px',
        fontWeight: '600',
        border: 'none',
        borderRadius: '12px',
        backgroundColor: '#38bdf8', 
        color: '#0f172a',
        cursor: 'pointer',
        transition: 'all 0.1s ease',
    },
    clearBtn: {
        width: '100%',
        padding: '12px',
        fontSize: '15px',
        fontWeight: '600',
        border: 'none',
        borderRadius: '12px',
        backgroundColor: '#ef4444', 
        color: '#ffffff',
        cursor: 'pointer',
        marginBottom: '25px',
        transition: 'background 0.2s'
    },
    resultBox: {
        padding: '16px',
        backgroundColor: '#0f172a',
        borderRadius: '16px',
        borderLeft: '4px solid #4ade80', 
        textAlign: 'left'
    },
    resultLabel: {
        fontSize: '12px',
        color: '#94a3b8',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        display: 'block',
        marginBottom: '4px'
    },
    resultValue: {
        fontSize: '28px',
        color: '#4ade80',
        margin: 0,
        fontWeight: '700',
        wordBreak: 'break-all'
    }
};

export default Display;