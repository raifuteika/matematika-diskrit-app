import React from 'react';

export default function AlternativeScores({ scores }) {
  return (
    <div>
      <h3 style={{ color: '#fadb14', margin: '0 0 5px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
        📊 1. Skor Matriks Alternatif
      </h3>
      <p style={{ color: '#bae7ff', fontSize: '13px', margin: '0 0 15px 0' }}>Kalkulasi fungsi utilitas penentuan bobot multi-variabel kelompok:</p>
      
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #177ddc', color: '#fadb14' }}>
              <th style={{ padding: '10px 5px' }}>Nama Kelompok</th>
              <th style={{ padding: '10px 5px' }}>Total Skor</th>
              <th style={{ padding: '10px 5px' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {scores.map((alt, idx) => (
              <tr key={idx} style={{ 
                borderBottom: '1px solid #233554', 
                backgroundColor: idx === 0 ? 'rgba(250, 219, 20, 0.1)' : 'transparent'
              }}>
                <td style={{ padding: '12px 5px', fontWeight: idx === 0 ? 'bold' : 'normal' }}>{alt.name}</td>
                <td style={{ padding: '12px 5px', color: idx === 0 ? '#fadb14' : '#fff', fontWeight: 'bold' }}>{alt.score} / 100</td>
                <td style={{ padding: '12px 5px' }}>
                  {idx === 0 ? (
                    <span style={{ backgroundColor: '#fadb14', color: '#000', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold', fontSize: '11px' }}>🏆 TERPADU</span>
                  ) : (
                    <span style={{ color: '#8c8c8c' }}>Alternatif</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}