import { useState } from 'react';

const JsPage = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);

  const calculateMedian = () => {
    // แปลงตัวอักษรเป็น Array ของตัวเลข
    const arr = input.split(',').map(num => parseFloat(num.trim())).filter(num => !isNaN(num));
    
    if (arr.length === 0) return;

    // --- Logic ล่าสุดที่เราคุยกัน ---
    const sorted = [...arr].sort((a, b) => a - b);
    const half = Math.floor(sorted.length / 2);

    let median;
    if (sorted.length % 2 !== 0) {
      median = sorted[half]; // เลขคี่: หยิบตัวกลาง
    } else {
      median = (sorted[half - 1] + sorted[half]) / 2.0; // เลขคู่: เฉลี่ย 2 ตัวกลาง
    }
    // ----------------------------

    setResult(median);
  };

  return (
    <div>
      <h2>โปรแกรมหาค่ามัธยฐาน (JavaScript)</h2>
      <p>กรอกตัวเลขคั่นด้วยคอมม่า (เช่น: 10, 20, 30)</p>
      <input 
        type="text" 
        value={input} 
        onChange={(e) => setInput(e.target.value)}
        placeholder="1, 2, 3"
        style={{ padding: '10px', width: '80%' }}
      />
      <button onClick={calculateMedian} style={{ padding: '10px 20px', marginLeft: '10px' }}>คำนวณ</button>
      
      {result !== null && (
        <div style={{ marginTop: '20px', fontSize: '20px', color: 'blue' }}>
          <strong>ค่ามัธยฐานคือ: {result}</strong>
        </div>
      )}
    </div>
  );
};

export default JsPage;