


const MentorPage = () => {
    return (
        <div style={{ textAlign: 'center' }}>
      <h1>ยินดีต้อนรับสู่โปรเจกต์ Mentor</h1>
      <p>หน้านี้อธิบายโจทย์และการทำงานร่วมกับที่ปรึกษา</p>
      <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '10px' }}>
        {/* แปะรูปของคุณตรงนี้ */}
        <img 
          src="https://via.placeholder.com/150" 
          alt="Mentor" 
          style={{ borderRadius: '50%', marginBottom: '15px' }} 
        />
        <p>ชื่อ-นามสกุล: [ชื่อของคุณ]</p>
        <p>บันทึก: "การเรียนรู้ที่ดีที่สุดคือการลงมือทำ"</p>
      </div>
    </div>
    );
};
export default MentorPage;