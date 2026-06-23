import React, { useState, useEffect } from 'react';
import { calculateScoresAndRecommendation } from './utils/discreteMath';
import MathAnalysis from './components/MathAnalysis';
import DecisionTree from './components/DecisionTree';
import AlternativeScores from './components/AlternativeScores';

function App() {
  const [name, setName] = useState('');
  const [interest, setInterest] = useState('AI / Data Science');
  const [grade, setGrade] = useState(80);
  const [threshold, setThreshold] = useState(75); 
  
  // State untuk navigasi halaman ('input' atau 'dashboard')
  const [page, setPage] = useState('input');
  const [result, setResult] = useState(null);

  // Database Dinamis Mahasiswa
  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem('real_students_data');
    return savedStudents ? JSON.parse(savedStudents) : [];
  });

  useEffect(() => {
    localStorage.setItem('real_students_data', JSON.stringify(students));
  }, [students]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return alert("Silakan masukkan nama Anda terlebih dahulu!");

    const { allScores, recommendedGroup, path } = calculateScoresAndRecommendation(interest, Number(grade), Number(threshold));
    
    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      interest,
      grade: Number(grade),
      group: recommendedGroup
    };

    setResult({ current: newStudent, path, allScores });
    setStudents([newStudent, ...students]);
    
    // Pindah otomatis ke halaman dashboard hasil setelah hitung data
    setPage('dashboard');
  };

  const handleClearData = () => {
    if (window.confirm("Kosongkan semua riwayat database mahasiswa asli?")) {
      setStudents([]);
      setResult(null);
      localStorage.removeItem('real_students_data');
      setPage('input');
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#0a192f', 
      color: '#fff', 
      fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      padding: '20px',
      boxSizing: 'border-box'
    }}>
      
      {/* HEADER UTAMA APLIKASI */}
      <header style={{ textAlign: 'center', marginBottom: '30px', borderBottom: '2px solid #fadb14', paddingBottom: '15px' }}>
        <h1 style={{ color: '#fadb14', margin: '0', fontSize: '2.2rem', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
          🎯 ACADEMIC RECOMMENDATION SYSTEM
        </h1>
        <p style={{ color: '#bae7ff', margin: '5px 0 0 0', fontSize: '1rem', letterSpacing: '0.5px' }}>
          Platform Komputasi Matematika Diskrit Riil • Model Multi-Atribut Scoring
        </p>
      </header>

      {/* HALAMAN 1: FORM INPUT PARAMETER */}
      {page === 'input' && (
        <div style={{ maxWidth: '600px', margin: '40px auto', animation: 'fadeIn 0.5s ease' }}>
          <form onSubmit={handleSubmit} style={{ 
            backgroundColor: '#112240', 
            padding: '30px', 
            borderRadius: '12px', 
            border: '2px solid #177ddc',
            boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
          }}>
            <h2 style={{ margin: '0 0 25px 0', color: '#fadb14', textAlign: 'center', borderBottom: '1px solid #233554', paddingBottom: '10px' }}>
              📥 Form Input Parameter
            </h2>
            
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#bae7ff' }}>1. Nama Mahasiswa Asli:</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ketik nama lengkap Anda..." style={{ width: '100%', padding: '12px', boxSizing: 'border-box', borderRadius: '6px', border: '1px solid #177ddc', backgroundColor: '#0a192f', color: '#fff', fontSize: '15px' }} />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#bae7ff' }}>2. Minat & Preferensi Bidang:</label>
              <select value={interest} onChange={(e) => setInterest(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #177ddc', backgroundColor: '#0a192f', color: '#fff', fontSize: '15px' }}>
                <option value="AI / Data Science">AI / Data Science</option>
                <option value="Web Development">Web Development</option>
                <option value="UI/UX & Design">UI/UX & Design</option>
              </select>
            </div>

            <div style={{ marginBottom: '25px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#bae7ff' }}>3. Nilai Mata Kuliah Acuan (0-100):</label>
              <input type="number" value={grade} onChange={(e) => setGrade(e.target.value)} min="0" max="100" style={{ width: '100%', padding: '12px', boxSizing: 'border-box', borderRadius: '6px', border: '1px solid #177ddc', backgroundColor: '#0a192f', color: '#fff', fontSize: '15px' }} />
            </div>

            <div style={{ backgroundColor: '#1d3557', padding: '15px', borderRadius: '8px', borderLeft: '5px solid #fadb14', marginBottom: '25px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#fadb14' }}>⚙️ 4. Batas KKM Kelompok (Batas Kelompok):</label>
              <input type="number" value={threshold} onChange={(e) => setThreshold(e.target.value)} min="50" max="95" style={{ width: '100%', padding: '10px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #fadb14', backgroundColor: '#0a192f', color: '#fff', fontWeight: 'bold' }} />
              <small style={{ color: '#bae7ff', display: 'block', marginTop: '6px', fontSize: '12px' }}>*Ambivalensi batas klasifikasi penentu sub-kelompok tingkat lanjut.</small>
            </div>

            <button type="submit" style={{ width: '100%', padding: '14px', backgroundColor: '#fadb14', color: '#000', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px', transition: 'all 0.3s', boxShadow: '0 4px 15px rgba(250,219,20,0.3)' }}>
              🚀 Simpan & Proses Analisis Diskrit
            </button>
          </form>
        </div>
      )}

      {/* HALAMAN 2: DASHBOARD UTAMA LANDSCAPE */}
      {page === 'dashboard' && result && (
        <div style={{ animation: 'fadeIn 0.5s ease' }}>
          
          {/* BANNER HIGHLIGHT HASIL REKOMENDASI TERTINGGI */}
          <div style={{ backgroundColor: '#112240', padding: '20px', borderRadius: '10px', border: '1px solid #fadb14', marginBottom: '25px', display: 'flex', justifyContent: 'between', alignItems: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
            <div style={{ flex: 1 }}>
              <h2 style={{ margin: '0 0 5px 0', color: '#fadb14' }}>🎉 Hasil Rekomendasi Tertinggi</h2>
              <p style={{ fontSize: '1.15rem', margin: '0', color: '#fff' }}>
                Mahasiswa <strong>{result.current.name}</strong> dialokasikan secara optimal ke: <span style={{ color: '#fadb14', borderBottom: '2px dashed #fadb14', pb: '2px', fontWeight: 'bold' }}>{result.current.group}</span>
              </p>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={() => setPage('input')} style={{ padding: '10px 20px', backgroundColor: '#177ddc', color: '#fff', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}>
                ⬅️ Input Data Lagi
              </button>
              <button onClick={handleClearData} style={{ padding: '10px 15px', backgroundColor: '#ff4d4f', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                🗑️ Reset
              </button>
            </div>
          </div>

          {/* TATA LETAK 3 KOTAK MEMANJANG (LANDSCAPE VIEW) */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
            gap: '20px',
            alignItems: 'start'
          }}>
            
            {/* KOTAK 1: TABEL SKOR ALTERNATIF */}
            <div style={{ backgroundColor: '#112240', padding: '20px', borderRadius: '10px', border: '1px solid #177ddc', minHeight: '520px', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }}>
              <AlternativeScores scores={result.allScores} />
            </div>

            {/* KOTAK 2: POHON KEPUTUSAN (DECISION TREE) */}
            <div style={{ backgroundColor: '#112240', padding: '20px', borderRadius: '10px', border: '1px solid #177ddc', minHeight: '520px', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }}>
              <DecisionTree path={result.path} />
            </div>

            {/* KOTAK 3: ANALISIS MATEMATIKA (RELASI & KOMBINATORIKA) */}
            <div style={{ backgroundColor: '#112240', padding: '20px', borderRadius: '10px', border: '1px solid #177ddc', minHeight: '520px', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }}>
              <MathAnalysis currentStudent={result.current} studentList={students} />
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default App;