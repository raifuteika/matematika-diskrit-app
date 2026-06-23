import React from 'react';
import { combination } from '../utils/discreteMath';

export default function MathAnalysis({ currentStudent, studentList }) {
  const sameGroupStudents = studentList.filter(s => s.group === currentStudent.group);
  const n = sameGroupStudents.length;
  const k = 2; 
  const totalCombinations = combination(n, k);

  return (
    <div>
      <h3 style={{ color: '#fadb14', margin: '0 0 15px 0' }}>📐 3. Komputasi Diskrit Riil</h3>
      
      {/* SEGMEN RELASI BINER */}
      <div style={{ marginBottom: '20px' }}>
        <h4 style={{ color: '#bae7ff', margin: '0 0 8px 0', fontSize: '14px' }}>A. Matriks Relasi Himpunan R ⊆ (S × G)</h4>
        <div style={{ maxHeight: '160px', overflowY: 'auto', border: '1px solid #233554', borderRadius: '6px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: '#0a192f', color: '#bae7ff', borderBottom: '1px solid #177ddc' }}>
                <th style={{ padding: '8px' }}>Mhs (S)</th>
                <th style={{ padding: '8px' }}>Nilai</th>
                <th style={{ padding: '8px' }}>Grup (G)</th>
              </tr>
            </thead>
            <tbody>
              {studentList.map((student, idx) => (
                <tr key={idx} style={{ 
                  borderBottom: '1px solid #233554',
                  backgroundColor: student.name === currentStudent.name ? 'rgba(23, 125, 220, 0.2)' : 'transparent'
                }}>
                  <td style={{ padding: '8px', fontWeight: student.name === currentStudent.name ? 'bold' : 'normal' }}>{student.name}</td>
                  <td style={{ padding: '8px' }}>{student.grade}</td>
                  <td style={{ padding: '8px', color: '#fadb14' }}>{student.group.replace('Kelompok ', '')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* SEGMEN KOMBINATORIKA */}
      <div>
        <h4 style={{ color: '#bae7ff', margin: '0 0 5px 0', fontSize: '14px' }}>B. Kombinatorika Kluster C(n, k)</h4>
        <p style={{ fontSize: '12px', color: '#8c8c8c', margin: '0 0 8px 0' }}>Banyak kemungkinan pasangan diskusi di kelompok ini:</p>
        
        <div style={{ 
          backgroundColor: '#0a192f', 
          padding: '10px', 
          borderRadius: '6px', 
          fontFamily: 'monospace', 
          fontSize: '12px', 
          border: '1px solid #177ddc',
          color: '#fadb14',
          lineHeight: '1.4',
          marginBottom: '10px'
        }}>
          <div>n = {n} anggota (riil), k = {k} orang</div>
          <div style={{ marginTop: '5px', fontWeight: 'bold', color: '#fff' }}>
            {"C("}{n}{","}{k}{") = "}{n}{"! / ("}{k}{"! * ("}{n}{"-"}{k}{")!) = "}{totalCombinations}{" susunan"}
          </div>
        </div>

        <span style={{ fontSize: '12px', color: '#bae7ff', fontWeight: 'bold' }}>Anggota aktif saat ini:</span>
        <div style={{ fontSize: '12px', color: '#fff', maxHeight: '60px', overflowY: 'auto', marginTop: '3px', paddingLeft: '5px' }}>
          {sameGroupStudents.map((s, i) => (
            <span key={i} style={{ marginRight: '10px', display: 'inline-block' }}>
              • {s.name} {s.name === currentStudent.name ? "(Anda)" : ""}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}