import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Target, 
  BookOpen, 
  CheckCircle2, 
  ClipboardList, 
  Cpu, 
  PlayCircle, 
  FileCheck, 
  ExternalLink, 
  MessageSquare,
  Menu,
  X,
  ChevronRight,
  Layers,
  Info,
  HelpCircle
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Types ---
type Section = 'Aim' | 'Theory' | 'Objective' | 'Pretest' | 'Procedure' | 'Simulation' | 'Posttest' | 'References' | 'Feedback';
type Topic = '8085' | 'AdderSubtractor';

interface Question {
  id: number;
  q: string;
  options: string[];
  correct: string;
}

// --- Simulation Components ---

const Simulation8085 = () => {
  const [val1, setVal1] = useState('00');
  const [val2, setVal2] = useState('00');
  const [op, setOp] = useState<'ADD' | 'SUB'>('ADD');
  const [result, setResult] = useState<number | null>(null);
  const [flags, setFlags] = useState({ S: 0, Z: 0, AC: 0, P: 0, CY: 0 });

  const calculate = () => {
    const n1 = parseInt(val1, 16) || 0;
    const n2 = parseInt(val2, 16) || 0;
    let res = 0;
    let carry = 0;
    let auxCarry = 0;

    if (op === 'ADD') {
      res = n1 + n2;
      carry = res > 0xFF ? 1 : 0;
      // Auxiliary Carry: carry from bit 3 to bit 4
      auxCarry = ((n1 & 0x0F) + (n2 & 0x0F) > 0x0F) ? 1 : 0;
    } else {
      res = n1 - n2;
      carry = res < 0 ? 1 : 0;
      // Auxiliary Carry in subtraction: borrow from bit 4 to bit 3
      auxCarry = ((n1 & 0x0F) < (n2 & 0x0F)) ? 1 : 0;
      if (res < 0) res = (res + 0x100) & 0xFF;
    }

    const finalRes = res & 0xFF;
    const binary = finalRes.toString(2).padStart(8, '0');
    const onesCount = (binary.match(/1/g) || []).length;

    setResult(finalRes);
    setFlags({
      S: (finalRes & 0x80) ? 1 : 0,
      Z: finalRes === 0 ? 1 : 0,
      AC: auxCarry,
      P: onesCount % 2 === 0 ? 1 : 0,
      CY: carry
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b pb-4">
        <h2 className="text-3xl font-bold text-slate-900">Simulation</h2>
        <div className="flex gap-2">
           <div className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-xs font-bold uppercase tracking-wider">8085 ALU</div>
           <div className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-bold uppercase tracking-wider">Real-time</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Inputs */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 flex items-center gap-2"><Info className="w-4 h-4 text-blue-500" /> Input Registers</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase">Register A (Hex)</label>
                <input 
                  type="text" 
                  maxLength={2}
                  value={val1}
                  onChange={(e) => setVal1(e.target.value.toUpperCase())}
                  className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-mono text-2xl focus:border-blue-500 outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase">Register B (Hex)</label>
                <input 
                  type="text" 
                  maxLength={2}
                  value={val2}
                  onChange={(e) => setVal2(e.target.value.toUpperCase())}
                  className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-mono text-2xl focus:border-blue-500 outline-none transition-all"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button 
                  onClick={() => setOp('ADD')}
                  className={cn("flex-1 py-3 rounded-xl font-bold transition-all", op === 'ADD' ? "bg-blue-600 text-white shadow-lg shadow-blue-100" : "bg-slate-100 text-slate-500")}
                >ADD</button>
                <button 
                  onClick={() => setOp('SUB')}
                  className={cn("flex-1 py-3 rounded-xl font-bold transition-all", op === 'SUB' ? "bg-blue-600 text-white shadow-lg shadow-blue-100" : "bg-slate-100 text-slate-500")}
                >SUB</button>
              </div>
              <button 
                onClick={calculate}
                className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all active:scale-95"
              >
                Execute Operation
              </button>
            </div>
          </div>
        </div>

        {/* Output Display */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-2xl space-y-8">
            <div className="flex justify-between items-center border-b border-slate-800 pb-4">
              <h3 className="font-mono text-slate-500 uppercase tracking-widest text-xs">Accumulator (Result)</h3>
              <span className="font-mono text-blue-400 text-xl">{result !== null ? result.toString(16).toUpperCase().padStart(2, '0') + 'H' : '--H'}</span>
            </div>

            <div className="space-y-4">
              <p className="font-mono text-slate-500 text-xs uppercase tracking-widest">Binary Representation</p>
              <div className="flex gap-2 justify-between">
                {(result !== null ? result.toString(2).padStart(8, '0') : '--------').split('').map((bit, i) => (
                  <div key={i} className={cn(
                    "flex-1 h-16 rounded-xl flex items-center justify-center font-mono text-2xl border-2 transition-all",
                    bit === '1' ? "bg-blue-500/20 border-blue-500 text-blue-400" : "bg-slate-800 border-slate-700 text-slate-600"
                  )}>
                    {bit}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <p className="font-mono text-slate-500 text-xs uppercase tracking-widest">Flag Register Status</p>
              <div className="grid grid-cols-5 gap-2">
                {[
                  { label: 'S', val: flags.S, desc: 'Sign' },
                  { label: 'Z', val: flags.Z, desc: 'Zero' },
                  { label: 'AC', val: flags.AC, desc: 'Aux Carry' },
                  { label: 'P', val: flags.P, desc: 'Parity' },
                  { label: 'CY', val: flags.CY, desc: 'Carry' }
                ].map((f, i) => (
                  <div key={i} className="space-y-2">
                    <div className={cn(
                      "h-12 rounded-xl flex items-center justify-center font-bold text-lg border-2 transition-all",
                      f.val === 1 ? "bg-yellow-500/20 border-yellow-500 text-yellow-400" : "bg-slate-800 border-slate-700 text-slate-600"
                    )}>
                      {f.val}
                    </div>
                    <p className="text-center text-[10px] font-black text-slate-500 uppercase">{f.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2"><HelpCircle className="w-4 h-4 text-blue-500" /> Analysis</h4>
            <div className="space-y-3 text-sm text-slate-600">
              <p>• Result in Decimal: <span className="font-bold text-slate-900">{result ?? '--'}</span></p>
              <p>• Parity: <span className="font-bold text-slate-900">{flags.P === 1 ? 'Even' : 'Odd'}</span></p>
              <p>• Sign: <span className="font-bold text-slate-900">{flags.S === 1 ? 'Negative' : 'Positive'}</span></p>
              <p>• Zero: <span className="font-bold text-slate-900">{flags.Z === 1 ? 'Yes' : 'No'}</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SimulationAdderSubtractor = () => {
  const [a, setA] = useState([0, 0, 0, 0]);
  const [b, setB] = useState([0, 0, 0, 0]);
  const [m, setM] = useState(0); // 0 for Add, 1 for Sub

  const toggleBit = (arr: number[], index: number, setter: any) => {
    const newArr = [...arr];
    newArr[index] = newArr[index] === 0 ? 1 : 0;
    setter(newArr);
  };

  const valA = parseInt(a.join(''), 2);
  const valB = parseInt(b.join(''), 2);
  
  // XOR Logic
  const bXor = b.map(bit => bit ^ m);
  
  // Full Adder Logic
  const results: number[] = [];
  let carry = m;
  for (let i = 3; i >= 0; i--) {
    const sum = a[i] ^ bXor[i] ^ carry;
    carry = (a[i] & bXor[i]) | (carry & (a[i] ^ bXor[i]));
    results.unshift(sum);
  }

  const finalResult = parseInt(results.join(''), 2);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b pb-4">
        <h2 className="text-3xl font-bold text-slate-900">Simulation</h2>
        <div className="flex gap-2">
           <button 
            onClick={() => setM(m === 0 ? 1 : 0)}
            className={cn(
              "px-6 py-2 rounded-full font-bold text-sm transition-all shadow-lg",
              m === 0 ? "bg-green-600 text-white shadow-green-100" : "bg-purple-600 text-white shadow-purple-100"
            )}
           >
             Mode: {m === 0 ? 'ADDITION (M=0)' : 'SUBTRACTION (M=1)'}
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* Input Panel */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Number A */}
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Input A (4-bit)</label>
                <span className="text-2xl font-black text-slate-900">Dec: {valA}</span>
              </div>
              <div className="flex gap-3">
                {a.map((bit, i) => (
                  <button 
                    key={i} 
                    onClick={() => toggleBit(a, i, setA)}
                    className={cn(
                      "flex-1 h-20 rounded-2xl font-mono text-3xl font-bold transition-all border-4",
                      bit === 1 ? "bg-blue-600 border-blue-400 text-white shadow-xl shadow-blue-100" : "bg-slate-50 border-slate-100 text-slate-300"
                    )}
                  >
                    {bit}
                  </button>
                ))}
              </div>
            </div>

            {/* Number B */}
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Input B (4-bit)</label>
                <span className="text-2xl font-black text-slate-900">Dec: {valB}</span>
              </div>
              <div className="flex gap-3">
                {b.map((bit, i) => (
                  <button 
                    key={i} 
                    onClick={() => toggleBit(b, i, setB)}
                    className={cn(
                      "flex-1 h-20 rounded-2xl font-mono text-3xl font-bold transition-all border-4",
                      bit === 1 ? "bg-purple-600 border-purple-400 text-white shadow-xl shadow-purple-100" : "bg-slate-50 border-slate-100 text-slate-300"
                    )}
                  >
                    {bit}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Logic Visualization */}
        <div className="bg-slate-900 rounded-3xl p-8 text-white space-y-10 shadow-2xl overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Layers className="w-64 h-64" />
          </div>

          <div className="space-y-6 relative z-10">
            <h3 className="font-mono text-slate-500 uppercase tracking-widest text-xs">Intermediate Logic (XOR Stage)</h3>
            <div className="flex gap-3 justify-end max-w-md ml-auto">
              {bXor.map((bit, i) => (
                <div key={i} className={cn(
                  "flex-1 h-12 rounded-xl flex items-center justify-center font-mono text-xl border-2",
                  bit === 1 ? "bg-purple-500/20 border-purple-500 text-purple-400" : "bg-slate-800 border-slate-700 text-slate-600"
                )}>
                  {bit}
                </div>
              ))}
              <div className="w-12 flex items-center justify-center text-slate-500 text-xs">B ⊕ M</div>
            </div>
          </div>

          <div className="space-y-6 relative z-10">
            <h3 className="font-mono text-slate-500 uppercase tracking-widest text-xs">Final Result (Sum/Difference)</h3>
            <div className="flex items-center gap-6">
              <div className="flex-1 flex gap-3">
                {results.map((bit, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ scale: 0.8 }} 
                    animate={{ scale: 1 }}
                    className={cn(
                      "flex-1 h-24 rounded-2xl flex items-center justify-center font-mono text-5xl font-black border-4 transition-all",
                      bit === 1 ? "bg-green-500/20 border-green-500 text-green-400 shadow-[0_0_30px_rgba(34,197,94,0.2)]" : "bg-slate-800 border-slate-700 text-slate-600"
                    )}
                  >
                    {bit}
                  </motion.div>
                ))}
              </div>
              <div className="space-y-2 shrink-0">
                <div className={cn(
                  "w-20 h-20 rounded-2xl flex flex-col items-center justify-center border-4",
                  carry === 1 ? "bg-red-500/20 border-red-500 text-red-400" : "bg-slate-800 border-slate-700 text-slate-600"
                )}>
                  <span className="text-2xl font-black">{carry}</span>
                  <span className="text-[10px] font-black uppercase tracking-tighter">Cout</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-800 flex justify-between items-center relative z-10">
            <div className="space-y-1">
              <p className="text-slate-500 text-xs uppercase font-black tracking-widest">Operation Summary</p>
              <p className="text-xl font-bold">
                {valA} {m === 0 ? '+' : '-'} {valB} = <span className={cn(m === 0 ? "text-green-400" : "text-purple-400")}>{m === 0 ? valA + valB : valA - valB}</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-slate-500 text-xs uppercase font-black tracking-widest">Binary Result</p>
              <p className="text-2xl font-mono font-black text-white">{carry}{results.join('')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const content8085 = { Simulation: Simulation8085 };
const contentAdderSubtractor = { Simulation: SimulationAdderSubtractor };

// --- Topic Data ---

const DATA_8085 = {
  Aim: () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-slate-900 border-b pb-2">Aim</h2>
      <p className="text-lg text-slate-700 leading-relaxed">
        To study and understand the generation of various status bit conditions (Flags) in the 8085 microprocessor after arithmetic and logical operations.
      </p>
      <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-2xl">
        <h4 className="font-bold text-blue-900 mb-2 flex items-center gap-2"><Info className="w-4 h-4" /> Key Concept</h4>
        <p className="text-blue-800 italic">
          The Flag register is a special purpose register. It is not used to store data, but to indicate the status of the result stored in the accumulator.
        </p>
      </div>
    </div>
  ),
  Theory: () => (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-slate-900 border-b pb-2">Theory</h2>
      <div className="prose prose-slate max-w-none space-y-6">
        <p className="text-slate-600">The 8085 microprocessor has five flags which are set or reset after an 8-bit operation. These are part of the 8-bit Flag Register (also known as the Program Status Word or PSW when combined with the Accumulator).</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm">
            <h3 className="font-bold text-blue-600 mb-3 flex items-center gap-2">Sign Flag (S)</h3>
            <p className="text-sm text-slate-600">If the MSB (D7) of the result is 1, the number is considered negative and the Sign flag is set. If D7 is 0, the number is positive and S is reset. This is crucial for signed arithmetic where the 8th bit represents the sign.</p>
          </div>
          <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm">
            <h3 className="font-bold text-blue-600 mb-3 flex items-center gap-2">Zero Flag (Z)</h3>
            <p className="text-sm text-slate-600">The Zero flag is set if the ALU operation results in 0. If the result is non-zero, the flag is reset. It is frequently used in loop control (e.g., DCR C followed by JNZ).</p>
          </div>
          <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm">
            <h3 className="font-bold text-blue-600 mb-3 flex items-center gap-2">Auxiliary Carry (AC)</h3>
            <p className="text-sm text-slate-600">In an arithmetic operation, when a carry is generated by digit D3 and passed on to digit D4, the AC flag is set. This flag is used internally for BCD (Binary Coded Decimal) arithmetic and the DAA instruction.</p>
          </div>
          <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm">
            <h3 className="font-bold text-blue-600 mb-3 flex items-center gap-2">Parity Flag (P)</h3>
            <p className="text-sm text-slate-600">After an operation, if the result has an even number of 1s, the parity flag is set (Even Parity). If it has an odd number of 1s, it is reset (Odd Parity). This is used for simple error checking in data transmission.</p>
          </div>
          <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm md:col-span-2">
            <h3 className="font-bold text-blue-600 mb-3 flex items-center gap-2">Carry Flag (CY)</h3>
            <p className="text-sm text-slate-600">If an arithmetic operation results in a carry (during addition) or a borrow (during subtraction) out of the MSB (D7), the Carry flag is set. It acts as a 9th bit for addition and a borrow indicator for subtraction.</p>
          </div>
        </div>

        <div className="bg-blue-900 p-8 rounded-3xl text-white shadow-xl">
          <h4 className="text-center font-mono text-blue-300 uppercase tracking-widest text-xs mb-6">Flag Register (PSW Lower Byte)</h4>
          <div className="flex justify-center overflow-x-auto">
            <table className="border-collapse font-mono">
              <thead>
                <tr>
                  {['D7', 'D6', 'D5', 'D4', 'D3', 'D2', 'D1', 'D0'].map(d => <th key={d} className="border border-blue-800 p-2 text-blue-400 text-xs">{d}</th>)}
                </tr>
              </thead>
              <tbody>
                <tr className="text-xl font-bold">
                  {['S', 'Z', 'X', 'AC', 'X', 'P', 'X', 'CY'].map((f, i) => (
                    <td key={i} className={cn("border border-blue-800 p-4 text-center min-w-[60px]", f === 'X' ? 'text-blue-900' : 'text-yellow-400')}>
                      {f}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-center mt-4 text-xs text-blue-400 italic">X = Don't Care / Undefined</p>
        </div>

        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
          <h3 className="text-xl font-bold text-slate-800 mb-4">Real-world Application: Conditional Branching</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            The status bits are the brain of the microprocessor's decision-making process. Instructions like <code>JZ</code> (Jump if Zero), <code>JNC</code> (Jump if No Carry), and <code>JP</code> (Jump if Positive) check these flags to decide the next instruction's address. Without these flags, complex algorithms, loops, and conditional logic would be impossible to implement in assembly language.
          </p>
        </div>
      </div>
    </div>
  ),
  Objective: [
    'To understand the internal architecture of the 8085 Flag Register.',
    'To analyze how different arithmetic operations affect the status bits.',
    'To learn the significance of the Auxiliary Carry flag in BCD operations.',
    'To differentiate between Sign and Carry flags in signed/unsigned arithmetic.',
    'To master the interpretation of the Parity flag for data integrity checks.'
  ],
  Pretest: [
    { id: 1, q: "Which flag is affected by BCD arithmetic?", options: ["Carry", "Zero", "Auxiliary Carry", "Parity"], correct: "Auxiliary Carry" },
    { id: 2, q: "If the result of an operation is 00H, which flag is set?", options: ["S", "Z", "P", "CY"], correct: "Z" },
    { id: 3, q: "The Sign flag is a reflection of which bit of the result?", options: ["D0", "D4", "D7", "D8"], correct: "D7" },
    { id: 4, q: "How many bits are used in the 8085 flag register?", options: ["4", "5", "8", "16"], correct: "5" },
    { id: 5, q: "Parity flag is set when the number of 1s in the result is?", options: ["Odd", "Even", "Zero", "Infinite"], correct: "Even" },
    { id: 6, q: "Which register is combined with the Accumulator to form the PSW?", options: ["B Register", "C Register", "Flag Register", "Stack Pointer"], correct: "Flag Register" },
    { id: 7, q: "The DAA instruction primarily uses which flag?", options: ["S", "Z", "AC", "P"], correct: "AC" }
  ],
  Procedure: [
    'Enter the first 8-bit number in Hexadecimal format (e.g., 05).',
    'Enter the second 8-bit number in Hexadecimal format (e.g., 02).',
    'Choose the operation: ADD or SUB.',
    'Click "Execute Operation" to trigger the ALU logic.',
    'Observe the 8-bit binary result in the Accumulator display.',
    'Verify each flag bit (S, Z, AC, P, CY) against the binary result manually.'
  ],
  Posttest: [
    { id: 1, q: "Adding 01H and FFH results in which Carry flag state?", options: ["Set (1)", "Reset (0)"], correct: "Set (1)" },
    { id: 2, q: "If result is 80H, the Sign flag will be?", options: ["0", "1"], correct: "1" },
    { id: 3, q: "Which flag is NOT present in 8085?", options: ["Overflow", "Parity", "Auxiliary Carry", "Zero"], correct: "Overflow" },
    { id: 4, q: "Subtracting 05H from 02H sets which flag?", options: ["Carry (Borrow)", "Zero", "Parity", "None"], correct: "Carry (Borrow)" },
    { id: 5, q: "The bits D1, D3, and D5 in the flag register are?", options: ["Always 1", "Always 0", "Undefined", "User defined"], correct: "Undefined" },
    { id: 6, q: "The Zero flag is set when the Accumulator contains?", options: ["00H", "FFH", "01H", "80H"], correct: "00H" },
    { id: 7, q: "Which instruction is used to check the Carry flag and jump?", options: ["JZ", "JNC", "JP", "JPE"], correct: "JNC" }
  ],
  References: [
    { title: 'Microprocessor Architecture, Programming, and Applications with the 8085', author: 'Ramesh Gaonkar' },
    { title: '8085 Microprocessor Fundamentals', author: 'B. Ram' },
    { title: 'Digital Computer Electronics', author: 'Albert Paul Malvino' }
  ]
};

const DATA_ADDER = {
  Aim: () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-slate-900 border-b pb-2">Aim</h2>
      <p className="text-lg text-slate-700 leading-relaxed">
        To design and simulate a 4-bit binary adder-subtractor circuit and understand the concept of 2's complement arithmetic.
      </p>
      <div className="bg-purple-50 border-l-4 border-purple-500 p-6 rounded-r-2xl">
        <h4 className="font-bold text-purple-900 mb-2 flex items-center gap-2"><Layers className="w-4 h-4" /> Circuit Logic</h4>
        <p className="text-purple-800 italic">
          A single circuit can perform both addition and subtraction by using XOR gates as "controlled inverters" for the subtrahend.
        </p>
      </div>
    </div>
  ),
  Theory: () => (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-slate-900 border-b pb-2">Theory</h2>
      <div className="prose prose-slate max-w-none space-y-6">
        <p className="text-slate-600">The 4-bit binary adder-subtractor is a combinational circuit that performs both addition and subtraction of two 4-bit binary numbers. It uses the principle of 2's complement for subtraction, allowing a single circuit to handle both operations efficiently.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
            <h3 className="font-bold text-purple-600 mb-3">Addition Mode (M=0)</h3>
            <p className="text-sm text-slate-600">When the control line M is 0, the XOR gates pass the B bits unchanged (B ⊕ 0 = B). The carry-in (Cin) to the first full adder is 0. The circuit performs A + B. This is the standard binary addition process.</p>
          </div>
          <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
            <h3 className="font-bold text-purple-600 mb-3">Subtraction Mode (M=1)</h3>
            <p className="text-sm text-slate-600">When M is 1, the XOR gates invert the B bits (B ⊕ 1 = B'). The carry-in (Cin) is 1. The circuit performs A + B' + 1. Since B' + 1 is the 2's complement of B, the operation becomes A + (-B), which is A - B.</p>
          </div>
        </div>

        <div className="bg-slate-900 p-8 rounded-3xl text-white shadow-xl">
          <h4 className="font-bold text-purple-300 mb-4 flex items-center gap-2"><Info className="w-4 h-4" /> Why 2's Complement?</h4>
          <p className="text-slate-300 text-sm leading-relaxed">
            In digital systems, subtraction is rarely performed directly. Instead, we add the negative of a number. The 2's complement system is preferred because it handles the sign bit naturally and eliminates the need for a separate subtraction circuit. This reduces hardware complexity and cost.
          </p>
        </div>

        <div className="bg-slate-50 p-6 rounded-2xl border border-dashed border-slate-300">
          <h4 className="font-bold text-slate-800 mb-4">XOR Gate Truth Table (Controlled Inverter)</h4>
          <table className="w-full text-center font-mono text-sm">
            <thead>
              <tr className="bg-slate-200">
                <th className="p-2 border">Control (M)</th>
                <th className="p-2 border">Input (B)</th>
                <th className="p-2 border">Output (Y)</th>
                <th className="p-2 border">Operation</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="p-2 border">0</td><td className="p-2 border">0</td><td className="p-2 border">0</td><td className="p-2 border" rowSpan={2}>Buffer (Pass)</td></tr>
              <tr><td className="p-2 border">0</td><td className="p-2 border">1</td><td className="p-2 border">1</td></tr>
              <tr className="bg-slate-100"><td className="p-2 border">1</td><td className="p-2 border">0</td><td className="p-2 border">1</td><td className="p-2 border" rowSpan={2}>Inverter (NOT)</td></tr>
              <tr className="bg-slate-100"><td className="p-2 border">1</td><td className="p-2 border">1</td><td className="p-2 border">0</td></tr>
            </tbody>
          </table>
        </div>

        <div className="bg-purple-50 p-6 rounded-2xl border border-purple-100">
          <h3 className="text-xl font-bold text-purple-800 mb-4">Overflow Condition</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            In 4-bit signed arithmetic, the range of numbers is -8 to +7. If the result of an operation falls outside this range, an <strong>overflow</strong> occurs. This is typically detected by checking if the carry into the MSB is different from the carry out of the MSB (V = C3 ⊕ C4).
          </p>
        </div>
      </div>
    </div>
  ),
  Objective: [
    'To understand the working of a Full Adder circuit.',
    'To learn how XOR gates can be used for conditional bit inversion.',
    'To implement 2\'s complement subtraction using an adder circuit.',
    'To analyze overflow and carry-out conditions in 4-bit arithmetic.',
    'To verify the circuit logic using binary-to-decimal conversion.'
  ],
  Pretest: [
    { id: 1, q: "What is the 2's complement of 1010?", options: ["0101", "0110", "1011", "1100"], correct: "0110" },
    { id: 2, q: "In an adder-subtractor, which gate is used as a controlled inverter?", options: ["AND", "OR", "XOR", "NAND"], correct: "XOR" },
    { id: 3, q: "If M=1, the circuit performs?", options: ["Addition", "Subtraction", "Multiplication", "Division"], correct: "Subtraction" },
    { id: 4, q: "How many full adders are required for a 4-bit adder?", options: ["1", "2", "4", "8"], correct: "4" },
    { id: 5, q: "What is the result of 1111 + 0001 in 4-bit binary?", options: ["0000", "1000", "1111", "0001"], correct: "0000" },
    { id: 6, q: "Which bit is the MSB in a 4-bit number?", options: ["D0", "D1", "D2", "D3"], correct: "D3" },
    { id: 7, q: "2's complement is obtained by?", options: ["1's complement + 1", "1's complement - 1", "Inverting bits", "Adding 2"], correct: "1's complement + 1" }
  ],
  Procedure: [
    'Set the input bits for number A by clicking the bit buttons (0/1).',
    'Set the input bits for number B by clicking the bit buttons (0/1).',
    'Toggle the Mode (M) button to choose between Addition and Subtraction.',
    'Observe the XOR outputs (inverted B bits if M=1).',
    'Check the final 4-bit result and the Carry/Borrow output.',
    'Verify the decimal equivalent shown at the bottom.'
  ],
  Posttest: [
    { id: 1, q: "If A=0101 and B=0011, what is A+B?", options: ["1000", "0111", "1001", "1010"], correct: "1000" },
    { id: 2, q: "In subtraction mode, the carry-in to the first adder is?", options: ["0", "1", "M", "A"], correct: "1" },
    { id: 3, q: "A 4-bit adder can represent decimal numbers up to?", options: ["7", "15", "16", "31"], correct: "15" },
    { id: 4, q: "If A=0010 and B=0010, A-B results in?", options: ["0000", "1111", "0100", "0010"], correct: "0000" },
    { id: 5, q: "The XOR gate output for M=1 and B=0 is?", options: ["0", "1"], correct: "1" },
    { id: 6, q: "Overflow in signed arithmetic is detected using?", options: ["Cout", "C3 XOR C4", "M", "A XOR B"], correct: "C3 XOR C4" },
    { id: 7, q: "If M=0, the XOR gate acts as a?", options: ["Inverter", "Buffer", "AND gate", "OR gate"], correct: "Buffer" }
  ],
  References: [
    { title: 'Digital Design', author: 'M. Morris Mano' },
    { title: 'Modern Digital Electronics', author: 'R.P. Jain' },
    { title: 'Fundamentals of Digital Circuits', author: 'A. Anand Kumar' }
  ]
};

// --- Shared Components ---

const QuizModule = ({ questions, title }: { questions: Question[], title: string }) => {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = questions.reduce((acc, q) => acc + (answers[q.id] === q.correct ? 1 : 0), 0);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b pb-4">
        <h2 className="text-3xl font-bold text-slate-900">{title}</h2>
        {submitted && (
          <div className="px-4 py-2 bg-blue-600 text-white rounded-full font-bold animate-bounce">
            Score: {score} / {questions.length}
          </div>
        )}
      </div>
      <div className="space-y-10">
        {questions.map((q) => (
          <div key={q.id} className="space-y-4">
            <div className="flex gap-3">
              <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 shrink-0">{q.id}</span>
              <p className="text-lg font-medium text-slate-800 pt-0.5">{q.q}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 ml-11">
              {q.options.map(opt => (
                <button
                  key={opt}
                  disabled={submitted}
                  onClick={() => setAnswers(prev => ({ ...prev, [q.id]: opt }))}
                  className={cn(
                    "p-4 text-left rounded-2xl border-2 transition-all relative overflow-hidden group",
                    answers[q.id] === opt 
                      ? "border-blue-600 bg-blue-50 text-blue-700 font-bold" 
                      : "border-slate-100 bg-white text-slate-600 hover:border-blue-200",
                    submitted && opt === q.correct && "border-green-500 bg-green-50 text-green-700",
                    submitted && answers[q.id] === opt && opt !== q.correct && "border-red-500 bg-red-50 text-red-700"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span>{opt}</span>
                    {submitted && opt === q.correct && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                    {submitted && answers[q.id] === opt && opt !== q.correct && <X className="w-5 h-5 text-red-500" />}
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
        {!submitted ? (
          <button 
            onClick={() => setSubmitted(true)}
            className="ml-11 px-10 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95"
          >
            Submit Quiz
          </button>
        ) : (
          <button 
            onClick={() => { setAnswers({}); setSubmitted(false); }}
            className="ml-11 px-10 py-4 bg-slate-200 text-slate-700 rounded-2xl font-bold hover:bg-slate-300 transition-all"
          >
            Retake Quiz
          </button>
        )}
      </div>
    </div>
  );
};

const ProcedureList = ({ steps }: { steps: string[] }) => (
  <div className="space-y-6">
    <h2 className="text-3xl font-bold text-slate-900 border-b pb-2">Procedure</h2>
    <div className="grid grid-cols-1 gap-4">
      {steps.map((step, i) => (
        <div key={i} className="flex gap-5 items-center p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-black shrink-0 shadow-lg shadow-blue-100">
            {i + 1}
          </div>
          <p className="text-slate-700 font-medium">{step}</p>
        </div>
      ))}
    </div>
  </div>
);

const ReferenceList = ({ refs }: { refs: { title: string; author: string }[] }) => (
  <div className="space-y-6">
    <h2 className="text-3xl font-bold text-slate-900 border-b pb-2">References</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {refs.map((ref, i) => (
        <div key={i} className="p-6 bg-white border border-slate-200 rounded-2xl flex items-start justify-between group hover:border-blue-500 transition-all hover:shadow-lg">
          <div className="space-y-1">
            <h4 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{ref.title}</h4>
            <p className="text-sm text-slate-500 italic">by {ref.author}</p>
          </div>
          <ExternalLink className="w-5 h-5 text-slate-300 group-hover:text-blue-500 shrink-0" />
        </div>
      ))}
    </div>
  </div>
);

const FeedbackForm = () => {
  const [sent, setSent] = useState(false);
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-slate-900 border-b pb-2">Feedback</h2>
      {sent ? (
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="p-12 bg-green-50 rounded-3xl text-center space-y-4">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-green-100">
            <CheckCircle2 className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-green-900">Thank You!</h3>
          <p className="text-green-700">Your feedback has been submitted successfully.</p>
          <button onClick={() => setSent(false)} className="text-green-600 font-bold underline">Send another</button>
        </motion.div>
      ) : (
        <form className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600">Full Name</label>
              <input required type="text" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="John Doe" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600">Email Address</label>
              <input required type="email" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="john@example.com" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-600">Lab Experience Rating</label>
            <div className="flex gap-4">
              {[1, 2, 3, 4, 5].map(n => (
                <button type="button" key={n} className="w-12 h-12 rounded-xl border-2 border-slate-100 hover:border-blue-500 hover:bg-blue-50 font-bold text-slate-400 hover:text-blue-600 transition-all">{n}</button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-600">Message</label>
            <textarea required className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all h-32" placeholder="Tell us about your experience..."></textarea>
          </div>
          <button className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 active:scale-[0.98]">
            Submit Feedback
          </button>
        </form>
      )}
    </div>
  );
};

// --- Main App Component ---

export default function App() {
  const [activeTopic, setActiveTopic] = useState<Topic>('8085');
  const [activeSection, setActiveSection] = useState<Section>('Aim');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const menuItems: { id: Section; icon: any }[] = [
    { id: 'Aim', icon: Target },
    { id: 'Theory', icon: BookOpen },
    { id: 'Objective', icon: CheckCircle2 },
    { id: 'Pretest', icon: ClipboardList },
    { id: 'Procedure', icon: PlayCircle },
    { id: 'Simulation', icon: Cpu },
    { id: 'Posttest', icon: FileCheck },
    { id: 'References', icon: ExternalLink },
    { id: 'Feedback', icon: MessageSquare },
  ];

  const renderContent = () => {
    const data = activeTopic === '8085' ? DATA_8085 : DATA_ADDER;
    const sim = activeTopic === '8085' ? content8085.Simulation : contentAdderSubtractor.Simulation;

    switch (activeSection) {
      case 'Aim': return <data.Aim />;
      case 'Theory': return <data.Theory />;
      case 'Objective': return (
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-slate-900 border-b pb-2">Objective</h2>
          <div className="grid grid-cols-1 gap-4">
            {data.Objective.map((obj, i) => (
              <div key={i} className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                <div className="bg-green-100 p-2 rounded-full"><CheckCircle2 className="w-5 h-5 text-green-600" /></div>
                <span className="text-slate-700 font-medium">{obj}</span>
              </div>
            ))}
          </div>
        </div>
      );
      case 'Pretest': return <QuizModule questions={data.Pretest} title="Pretest" />;
      case 'Procedure': return <ProcedureList steps={data.Procedure} />;
      case 'Simulation': return React.createElement(sim);
      case 'Posttest': return <QuizModule questions={data.Posttest} title="Posttest" />;
      case 'References': return <ReferenceList refs={data.References} />;
      case 'Feedback': return <FeedbackForm />;
      default: return <data.Aim />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      {/* Sidebar */}
      <motion.aside 
        animate={{ width: isSidebarOpen ? 280 : 80 }} 
        className="bg-white border-r border-slate-200 flex flex-col fixed h-full z-50 shadow-2xl shadow-slate-200/50"
      >
        <div className="p-6 flex items-center justify-between border-b border-slate-100">
          {isSidebarOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-100">
                <Cpu className="w-5 h-5 text-white" />
              </div>
              <span className="font-black text-xl tracking-tighter uppercase">Virtual<span className="text-blue-600">Brainer</span></span>
            </motion.div>
          )}
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-colors">
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        
        <div className="p-4 space-y-6 overflow-y-auto flex-1">
          {/* Topic Switcher */}
          <div className="space-y-2">
            {isSidebarOpen && <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Select Experiment</p>}
            <div className="space-y-1">
              {[
                { id: '8085', label: '8085 Status Bits', icon: Cpu, color: 'blue' },
                { id: 'AdderSubtractor', label: '4-Bit Adder/Sub', icon: Layers, color: 'purple' }
              ].map(t => (
                <button 
                  key={t.id} 
                  onClick={() => { setActiveTopic(t.id as any); setActiveSection('Aim'); }} 
                  className={cn(
                    "w-full flex items-center gap-3 p-3 rounded-2xl transition-all group relative",
                    activeTopic === t.id 
                      ? "bg-slate-900 text-white shadow-xl shadow-slate-200" 
                      : "text-slate-500 hover:bg-slate-50"
                  )}
                >
                  <t.icon className={cn("w-5 h-5 shrink-0", activeTopic === t.id ? "text-white" : "text-slate-400 group-hover:text-slate-600")} />
                  {isSidebarOpen && <span className="text-sm font-bold truncate">{t.label}</span>}
                  {activeTopic === t.id && !isSidebarOpen && (
                    <div className="absolute right-0 w-1 h-4 bg-white rounded-l-full" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <nav className="space-y-1 pt-4 border-t border-slate-100">
            {isSidebarOpen && <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2 mb-2">Lab Sections</p>}
            {menuItems.map(item => (
              <button 
                key={item.id} 
                onClick={() => setActiveSection(item.id)} 
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-2xl transition-all group",
                  activeSection === item.id 
                    ? "bg-blue-50 text-blue-600 font-bold" 
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <item.icon className={cn("w-5 h-5 shrink-0", activeSection === item.id ? "text-blue-600" : "text-slate-400 group-hover:text-slate-600")} />
                {isSidebarOpen && <span className="text-sm">{item.id}</span>}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-100">
          <div className={cn("bg-slate-50 rounded-2xl p-4 border border-slate-200", !isSidebarOpen && "hidden")}>
             <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Current Session</p>
             <p className="text-xs font-bold text-slate-700 truncate">{activeTopic === '8085' ? '8085 Microprocessor' : 'Adder-Subtractor'}</p>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className={cn("flex-1 flex flex-col transition-all duration-300", isSidebarOpen ? "ml-[280px]" : "ml-[80px]")}>
        <header className="bg-white/80 backdrop-blur-xl border-b border-slate-200 sticky top-0 z-40 px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3 text-sm">
            <div className="bg-slate-100 p-1.5 rounded-lg"><HelpCircle className="w-4 h-4 text-slate-400" /></div>
            <span className="text-slate-400 font-medium">{activeTopic === '8085' ? 'Microprocessor Lab' : 'Digital Electronics Lab'}</span>
            <ChevronRight className="w-4 h-4 text-slate-300" />
            <span className="font-black text-slate-900 uppercase tracking-tight">{activeSection}</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end">
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Lab Status</span>
               <span className="text-xs font-bold text-green-500 flex items-center gap-1.5">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                  Active Session
               </span>
            </div>
          </div>
        </header>

        <div className="p-10 max-w-5xl mx-auto w-full flex-1">
          <AnimatePresence mode="wait">
            <motion.div 
              key={`${activeTopic}-${activeSection}`} 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>

        <footer className="p-10 border-t border-slate-200 bg-white/50 text-center space-y-2">
          <p className="text-slate-500 font-bold text-sm tracking-tight uppercase">Virtual Brainer</p>
          <p className="text-slate-400 text-xs">Designed for Engineering Education. All simulations are based on standard hardware logic.</p>
        </footer>
      </main>
    </div>
  );
}
