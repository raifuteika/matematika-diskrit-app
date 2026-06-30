import React from 'react';
import { combination, calculateMultinomialCombinations, ALTERNATIVE_GROUPS } from '../utils/discreteMath';

export default function MathAnalysis({ currentStudent, studentList }) {
  // 1. Dapatkan semua teman yang berada di kelompok yang sama dengan mahasiswa aktif
  const sameGroupStudents = studentList.filter(s => s.group === currentStudent.group);
  const n = sameGroupStudents.length;
  const k = 2; 
  
  // Mencegah error perhitungan kombinasi jika jumlah anggota kelompok (n) kurang dari 2
  const localCombinations = n >= k ? combination(n, k) : 0;

  // 2. Hitung Kombinasi Pembentukan Formasi Kelas Secara Global
  const totalStudentsCount = studentList.length;
  const averageGroupSize = 3; 
  const globalPartitionWays = calculateMultinomialCombinations(totalStudentsCount, averageGroupSize);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
      
      {/* SEGMEN UTAMA: JUDUL KOMPUTASI */}
      <div>
        <h3 style={{ color: '#fadb14', margin: '0 0 5px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
          📐 3. Komputasi Diskrit & Analisis Sistem
        </h3>
        <p style={{ color: '#bae7ff', fontSize: '13px', margin: '0' }}>
          Penerapan Teori Relasi dan Kombinatorika untuk menentukan validasi penempatan belajar Anda.
        </p>
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid #233554', margin: '0' }} />

      {/* A. PENERAPAN TEORI RELASI */}
      <div>
        <h4 style={{ color: '#fadb14', margin: '0 0 4px 0', fontSize: '14px' }}>
          A. Matriks Relasi Keanggotaan Kelompok Belajar
        </h4>
        <p style={{ fontSize: '12px', color: '#8c8c8c', margin: '0 0 12px 0', lineHeight: '1.4' }}>
          Berdasarkan <strong>Teori Relasi Himpunan</strong>, tabel di bawah memetakan hubungan biner antara elemen Mahasiswa (S) dan Himpunan Kelompok (K). Angka <span style={{ color: '#fadb14', fontWeight: 'bold' }}>1</span> menandakan Anda aktif berelasi dengan kelompok tersebut.
        </p>

        {/* Tabel Matriks */}
        <div style={{ overflowX: 'auto', border: '1px solid #177ddc', borderRadius: '8px', backgroundColor: '#0a192f' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', textAlign: 'center' }}>
            <thead>
              <tr style={{ backgroundColor: '#112240', color: '#bae7ff', borderBottom: '2px solid #177ddc' }}>
                <th style={{ padding: '10px', textAlign: 'left', fontWeight: '600' }}>Nama Mahasiswa</th>
                {ALTERNATIVE_GROUPS.map(g => (
                  <th key={g.id} style={{ padding: '10px', minWidth: '45px', fontWeight: '600' }} title={g.name}>
                    K{g.id}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {studentList.map((student, idx) => (
                <tr key={idx} style={{ 
                  borderBottom: '1px solid #233554',
                  backgroundColor: student.name === currentStudent.name ? 'rgba(23, 125, 220, 0.15)' : 'transparent'
                }}>
                  <td style={{ padding: '10px', textAlign: 'left', fontWeight: student.name === currentStudent.name ? 'bold' : 'normal', color: '#fff' }}>
                    {student.name} {student.name === currentStudent.name ? "(Anda)" : ""}
                  </td>
                  {ALTERNATIVE_GROUPS.map(g => {
                    const isRelated = student.group === g.name;
                    return (
                      <td key={g.id} style={{ 
                        padding: '10px', 
                        color: isRelated ? '#000' : '#8c8c8c', 
                        fontWeight: 'bold',
                        backgroundColor: isRelated ? '#fadb14' : 'transparent',
                        transition: 'all 0.3s'
                      }}>
                        {isRelated ? "1" : "0"}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Legenda Informasi Tabel agar Mahasiswa Paham */}
        <div style={{ marginTop: '10px', padding: '10px', backgroundColor: '#112240', borderRadius: '6px', border: '1px solid #233554' }}>
          <span style={{ fontSize: '11px', color: '#bae7ff', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>📋 Keterangan Kode Kelompok (K):</span>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px', fontSize: '11px', color: '#8c8c8c' }}>
            <div><strong>K1/K2:</strong> Artificial Intelligence</div>
            <div><strong>K3/K4:</strong> Web Development</div>
            <div><strong>K5/K6:</strong> Cyber Security</div>
            <div><strong>K7/K8:</strong> Mobile Apps</div>
            <div><strong>K9/K10:</strong> UI/UX & Product</div>
          </div>
        </div>
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid #233554', margin: '0' }} />

      {/* B. PENERAPAN KOMBINATORIKA */}
      <div>
        <h4 style={{ color: '#fadb14', margin: '0 0 10px 0', fontSize: '14px' }}>
          B. Analisis Kombinatorika & Kemungkinan Penempatan
        </h4>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          
          {/* Box 1: Kombinasi Kelompok Internal */}
          <div style={{ backgroundColor: '#112240', padding: '14px', borderRadius: '8px', borderLeft: '4px solid #fadb14' }}>
            <span style={{ fontSize: '13px', color: '#fff', fontWeight: 'bold', display: 'block' }}>
              👥 Analisis Interaksi Kelompok Anda
            </span>
            <p style={{ margin: '4px 0 10px 0', fontSize: '12px', color: '#bae7ff', lineHeight: '1.4' }}>
              Saat ini terdapat <strong>{n} mahasiswa</strong> di dalam kelompok Anda. Rumus Kombinasi digunakan untuk menghitung jumlah pasangan diskusi unik beranggotakan 2 orang yang dapat dibentuk tanpa memperhatikan urutan.
            </p>
            <div style={{ fontFamily: 'monospace', fontSize: '12px', color: '#fadb14', backgroundColor: '#0a192f', padding: '8px', borderRadius: '4px' }}>
              {n >= 2 ? (
                <>
                  <div>Rumus Kombinasi: C({n}, 2) = {n}! / (2! × ({n}-2)!)</div>
                  <div style={{ marginTop: '4px', fontWeight: 'bold', color: '#fff' }}>
                    ➔ Hasil: Terbentuk {localCombinations} kombinasi pasangan belajar aktif.
                  </div>
                </>
              ) : (
                <div style={{ color: '#8c8c8c', fontStyle: 'italic' }}>
                  *Menunggu anggota mahasiswa lain bergabung untuk mengalkulasi pasangan kombinasi diskusi C(n, 2).
                </div>
              )}
            </div>
            {n > 0 && (
              <div style={{ marginTop: '8px', fontSize: '12px', color: '#8c8c8c' }}>
                <strong>Anggota Aktif:</strong> {sameGroupStudents.map(s => s.name).join(', ')}
              </div>
            )}
          </div>

          {/* Box 2: Kombinasi Penempatan Global */}
          <div style={{ backgroundColor: '#112240', padding: '14px', borderRadius: '8px', borderLeft: '4px solid #177ddc' }}>
            <span style={{ fontSize: '13px', color: '#fff', fontWeight: 'bold', display: 'block' }}>
              🌐 Kemungkinan Formasi Kelas Global
            </span>
            <p style={{ margin: '4px 0 10px 0', fontSize: '12px', color: '#bae7ff', lineHeight: '1.4' }}>
              Berdasarkan prinsip <strong>Kombinatorika Multinomial (Partisi Himpunan)</strong>, sistem menghitung total variasi formasi yang mungkin terjadi untuk menyusun seluruh <strong>{totalStudentsCount} mahasiswa</strong> yang terdaftar ke dalam kluster-kluster kelompok kelas.
            </p>
            <div style={{ fontFamily: 'monospace', fontSize: '12px', color: '#177ddc', backgroundColor: '#0a192f', padding: '8px', borderRadius: '4px' }}>
              <span style={{ color: '#fadb14', fontWeight: 'bold' }}>
                Total Alternatif Formasi Penempatan = {globalPartitionWays.toLocaleString('id-ID')} Susunan Kelas
              </span>
            </div>
            <p style={{ margin: '8px 0 0 0', fontSize: '11px', color: '#8c8c8c', fontStyle: 'italic' }}>
              *Sistem secara cerdas memilih 1 formasi yang paling optimal dari total kemungkinan susunan di atas berdasarkan kecocokan KKM PCR Anda.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}