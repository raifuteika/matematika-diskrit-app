import React, { useState, useEffect } from 'react';
import { calculateScoresAndRecommendation } from './utils/discreteMath';
import MathAnalysis from './components/MathAnalysis';
import DecisionTree from './components/DecisionTree';
import AlternativeScores from './components/AlternativeScores';

function App() {
  const [name, setName] = useState('');
  const [interest, setInterest] = useState('Artificial Intelligence');
  const [grade, setGrade] = useState(80);
  
  const threshold = 60; 
  
  const [page, setPage] = useState('input');
  const [result, setResult] = useState(null);

  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem('real_students_data');
    return savedStudents ? JSON.parse(savedStudents) : [];
  });

  // Inject CSS RESET global saat aplikasi dimuat agar menghapus ruang hitam di pinggir browser
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      #root {
        max-width: 100% !important;
        width: 100vw !important;
        margin: 0 !important;
        padding: 0 !important;
        text-align: left !important;
      }
      body {
        margin: 0 !important;
        padding: 0 !important;
        overflow-x: hidden;
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  useEffect(() => {
    localStorage.setItem('real_students_data', JSON.stringify(students));
  }, [students]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return alert("Silakan masukkan nama Anda terlebih dahulu!");

    const { allScores, recommendedGroup, path } = calculateScoresAndRecommendation(interest, Number(grade), threshold);
    
    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      interest,
      grade: Number(grade),
      group: recommendedGroup
    };

    setResult({ current: newStudent, path, allScores });
    setStudents([newStudent, ...students]);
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
      width: '100vw',
      backgroundColor: '#0a192f', 
      color: '#fff', 
      fontFamily: '"Segoe UI", Roboto, sans-serif',
      boxSizing: 'border-box',
      margin: 0,
      padding: 0
    }}>
      
      {/* HALAMAN 1: FORM INPUT PARAMETER KETIKA DI AWAL */}
      {page === 'input' && (
        <div style={{ 
          minHeight: '100vh',
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'center', 
          alignItems: 'center',
          padding: '20px',
          boxSizing: 'border-box'
        }}>
          <header style={{ textAlign: 'center', marginBottom: '30px' }}>
            <h1 style={{ color: '#fadb14', margin: '0 0 10px 0', fontSize: '2.2rem', fontWeight: '800' }}>
              🎯 ACADEMIC RECOMMENDATION SYSTEM
            </h1>
            <p style={{ color: '#bae7ff', margin: '0', fontSize: '1rem' }}>
              Platform Komputasi Matematika Diskrit PCR • Batas Kelulusan Prasyarat 60
            </p>
          </header>

          <form onSubmit={handleSubmit} style={{ 
            backgroundColor: '#112240', 
            padding: '40px', 
            borderRadius: '16px', 
            border: '1px solid #177ddc',
            boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
            width: '100%',
            maxWidth: '540px',
            boxSizing: 'border-box'
          }}>
            <h2 style={{ margin: '0 0 30px 0', color: '#fadb14', textAlign: 'center', fontSize: '1.5rem' }}>
              📥 Pendaftaran Kelompok Belajar
            </h2>
            
            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#bae7ff' }}>Nama Lengkap Mahasiswa:</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ketik nama lengkap Anda..." style={{ width: '100%', padding: '14px', boxSizing: 'border-box', borderRadius: '8px', border: '1px solid #177ddc', backgroundColor: '#0a192f', color: '#fff', fontSize: '15px' }} />
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#bae7ff' }}>Minat & Preferensi Bidang:</label>
              <select value={interest} onChange={(e) => setInterest(e.target.value)} style={{ width: '100%', padding: '14px', borderRadius: '8px', border: '1px solid #177ddc', backgroundColor: '#0a192f', color: '#fff', fontSize: '15px' }}>
                <option value="Artificial Intelligence">Artificial Intelligence</option>
                <option value="Web Development">Web Development</option>
                <option value="Cyber Security">Cyber Security</option>
                <option value="Mobile Apps">Mobile Apps</option>
                <option value="UI/UX & Product">UI/UX & Product</option>
              </select>
            </div>

            <div style={{ marginBottom: '28px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#bae7ff' }}>Nilai Mata Kuliah Prasyarat Acuan (0-100):</label>
              <input type="number" value={grade} onChange={(e) => setGrade(e.target.value)} min="0" max="100" style={{ width: '100%', padding: '14px', boxSizing: 'border-box', borderRadius: '8px', border: '1px solid #177ddc', backgroundColor: '#0a192f', color: '#fff', fontSize: '15px' }} />
            </div>

            <div style={{ backgroundColor: 'rgba(29, 53, 87, 0.6)', padding: '16px', borderRadius: '10px', borderLeft: '4px solid #fadb14', marginBottom: '30px' }}>
              <span style={{ display: 'block', fontWeight: '700', color: '#fadb14', marginBottom: '4px', fontSize: '13px' }}>⚙️ KKM Prasyarat Akademik Terkunci:</span>
              <span style={{ fontSize: '14px', color: '#fff' }}>Batas Kelulusan Minimal: <strong>60 Poin (Skala C)</strong></span>
            </div>

            <button type="submit" style={{ width: '100%', padding: '16px', backgroundColor: '#fadb14', color: '#000', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px', boxShadow: '0 4px 15px rgba(250,219,20,0.3)' }}>
              🚀 Simpan & Buka Dashboard Analisis
            </button>
          </form>
        </div>
      )}

      {page === 'dashboard' && result && (
        <div style={{ 
          display: 'flex', 
          width: '100vw', 
          height: '100vh', 
          overflow: 'hidden', 
          boxSizing: 'border-box',
          margin: 0,
          padding: 0
        }}>
          
          {/* KOLOM 1: SIDEBAR KONTROL MENU (KIRI) */}
          <aside style={{ 
            width: '240px', 
            backgroundColor: '#112240', 
            borderRight: '1px solid #233554', 
            padding: '24px', 
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            flexShrink: 0
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
              <div>
                <div style={{ color: '#fadb14', fontSize: '1.2rem', fontWeight: '800', letterSpacing: '0.5px' }}>🎯 REC-SYSTEM</div>
                <div style={{ fontSize: '11px', color: '#8c8c8c', marginTop: '4px' }}>PCR Academic Dashboard</div>
              </div>

              <div style={{ backgroundColor: '#0a192f', padding: '16px', borderRadius: '12px', border: '1px solid #233554' }}>
                <div style={{ fontSize: '11px', color: '#8c8c8c', textTransform: 'uppercase', fontWeight: 'bold' }}>Pengguna Aktif</div>
                <div style={{ fontWeight: 'bold', fontSize: '15px', color: '#fff', marginTop: '4px' }}>{result.current.name}</div>
                <div style={{ fontSize: '12px', color: '#bae7ff', marginTop: '2px' }}>Nilai Acuan: {result.current.grade}</div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <button onClick={() => setPage('input')} style={{ width: '100%', padding: '12px', backgroundColor: '#177ddc', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
                ➕ Tambah Data Baru
              </button>
              <button onClick={handleClearData} style={{ width: '100%', padding: '12px', backgroundColor: 'transparent', color: '#ff4d4f', border: '1px solid #ff4d4f', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
                🗑️ Reset Basis Data
              </button>
            </div>
          </aside>

          {/* KOLOM 2: AREA KONTEN UTAMA (TENGAH) */}
          <main style={{ 
            flex: 1, 
            padding: '30px', 
            boxSizing: 'border-box', 
            overflowY: 'auto',
            display: 'flex', 
            flexDirection: 'column', 
            gap: '24px'
          }}>
            {/* Banner Hasil Rekomendasi */}
            <div style={{ 
              background: 'linear-gradient(135deg, #177ddc 0%, #112240 100%)', 
              padding: '24px', 
              borderRadius: '16px', 
              border: '1px solid #fadb14',
              boxShadow: '0 8px 24px rgba(0,0,0,0.2)'
            }}>
              <span style={{ backgroundColor: '#fadb14', color: '#000', padding: '3px 8px', borderRadius: '20px', fontWeight: 'bold', fontSize: '11px' }}>
                ALOKASI PENEMPATAN OPTIMAL
              </span>
              <h2 style={{ margin: '10px 0 4px 0', color: '#fff', fontSize: '1.6rem', fontWeight: '800' }}>
                {result.current.group}
              </h2>
              <p style={{ margin: '0', color: '#bae7ff', fontSize: '13px' }}>
                Elemen mahasiswa <strong>{result.current.name}</strong> berhasil dipetakan ke kluster kompetensi berdasarkan kriteria akademik PCR.
              </p>
            </div>

            {/* Tabel Skor Alternatif */}
            <div style={{ backgroundColor: '#112240', padding: '24px', borderRadius: '16px', border: '1px solid #233554' }}>
              <AlternativeScores scores={result.allScores} />
            </div>
            
            {/* Matriks Relasi Biner & Kombinatorika */}
            <div style={{ backgroundColor: '#112240', padding: '24px', borderRadius: '16px', border: '1px solid #233554' }}>
              <MathAnalysis currentStudent={result.current} studentList={students} />
            </div>
          </main>

          {/* KOLOM 3: PANEL POHON KEPUTUSAN KANAN (SEJAJAR HORIZONTAL) */}
          <aside style={{ 
            width: '350px', 
            backgroundColor: '#112240', 
            borderLeft: '1px solid #233554', 
            padding: '30px', 
            boxSizing: 'border-box',
            overflowY: 'auto',
            flexShrink: 0
          }}>
            <DecisionTree path={result.path} />
          </aside>

        </div>
      )}
    </div>
  );
}

export default App;