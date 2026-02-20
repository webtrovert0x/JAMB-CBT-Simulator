import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";

interface CalculatorProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Calculator: React.FC<CalculatorProps> = ({ isOpen, onClose }) => {
  const [display, setDisplay] = useState("0");
  const [operator, setOperator] = useState<string | null>(null);
  const [prevValue, setPrevValue] = useState<number | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const handleDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === "0" ? digit : display + digit);
    }
  };

  const handleOperator = (op: string) => {
    const value = parseFloat(display);
    if (prevValue === null) {
      setPrevValue(value);
    } else if (operator) {
      const result = performCalculation(operator, prevValue, value);
      setPrevValue(result);
      setDisplay(String(result));
    }
    setWaitingForOperand(true);
    setOperator(op);
  };

  const performCalculation = (op: string, a: number, b: number) => {
    switch (op) {
      case "+":
        return a + b;
      case "-":
        return a - b;
      case "*":
        return a * b;
      case "/":
        return b !== 0 ? a / b : 0;
      default:
        return b;
    }
  };

  const handleEqual = () => {
    const value = parseFloat(display);
    if (operator && prevValue !== null) {
      const result = performCalculation(operator, prevValue, value);
      setDisplay(String(result));
      setPrevValue(null);
      setOperator(null);
      setWaitingForOperand(true);
    }
  };

  const handleClear = () => {
    setDisplay("0");
    setPrevValue(null);
    setOperator(null);
    setWaitingForOperand(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
        >
          <div className="bg-slate-800 rounded-2xl shadow-2xl w-80 overflow-hidden border border-slate-700">
            <div className="flex justify-between items-center p-4 bg-slate-900 border-b border-slate-700">
              <h3 className="text-white font-semibold">Calculator</h3>
              <button onClick={onClose} className="text-slate-400 hover:text-white">
                <X size={20} />
              </button>
            </div>
            <div className="p-6">
              <div className="bg-slate-900 text-right text-3xl font-mono p-4 rounded-lg text-white mb-4 border border-slate-700 h-16 flex items-center justify-end overflow-hidden">
                {display}
              </div>
              <div className="grid grid-cols-4 gap-3">
                {["7", "8", "9", "/"].map((btn) => (
                  <button
                    key={btn}
                    onClick={() => (["/"].includes(btn) ? handleOperator(btn) : handleDigit(btn))}
                    className={`h-12 rounded-lg font-semibold text-lg transition-colors ${
                      ["/"].includes(btn)
                        ? "bg-orange-500 hover:bg-orange-600 text-white"
                        : "bg-slate-700 hover:bg-slate-600 text-white"
                    }`}
                  >
                    {btn}
                  </button>
                ))}
                {["4", "5", "6", "*"].map((btn) => (
                  <button
                    key={btn}
                    onClick={() => (["*"].includes(btn) ? handleOperator(btn) : handleDigit(btn))}
                    className={`h-12 rounded-lg font-semibold text-lg transition-colors ${
                      ["*"].includes(btn)
                        ? "bg-orange-500 hover:bg-orange-600 text-white"
                        : "bg-slate-700 hover:bg-slate-600 text-white"
                    }`}
                  >
                    {btn}
                  </button>
                ))}
                {["1", "2", "3", "-"].map((btn) => (
                  <button
                    key={btn}
                    onClick={() => (["-"].includes(btn) ? handleOperator(btn) : handleDigit(btn))}
                    className={`h-12 rounded-lg font-semibold text-lg transition-colors ${
                      ["-"].includes(btn)
                        ? "bg-orange-500 hover:bg-orange-600 text-white"
                        : "bg-slate-700 hover:bg-slate-600 text-white"
                    }`}
                  >
                    {btn}
                  </button>
                ))}
                {["C", "0", "=", "+"].map((btn) => (
                  <button
                    key={btn}
                    onClick={() => {
                      if (btn === "C") handleClear();
                      else if (btn === "=") handleEqual();
                      else if (btn === "+") handleOperator(btn);
                      else handleDigit(btn);
                    }}
                    className={`h-12 rounded-lg font-semibold text-lg transition-colors ${
                      btn === "C"
                        ? "bg-red-500 hover:bg-red-600 text-white"
                        : btn === "="
                        ? "bg-green-500 hover:bg-green-600 text-white"
                        : btn === "+"
                        ? "bg-orange-500 hover:bg-orange-600 text-white"
                        : "bg-slate-700 hover:bg-slate-600 text-white"
                    }`}
                  >
                    {btn}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
