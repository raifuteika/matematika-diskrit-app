import React from 'react';

export default function DecisionTree({ path }) {
  return (
    <div>
      <h3 style={{ color: '#fadb14', margin: '0 0 5px 0', fontSize: '16px' }}>🌳 2. Jalur Pohon Keputusan</h3>
      <p style={{ color: '#bae7ff', fontSize: '13px', margin: '0 0 20px 0' }}>Alur inferensi logika Boolean/Proposisi penentuan keputusan:</p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {path.map((step, index) => (
          <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', width: '100%' }}>
            <div style={{ 
              backgroundColor: index === path.length - 1 ? '#fadb14' : '#0a192f',
              color: index === path.length - 1 ? '#000' : '#fff',
              padding: '12px 14px',
              borderRadius: '8px',
              fontWeight: '600',
              fontSize: '13px',
              border: index === path.length - 1 ? 'none' : '1px solid #177ddc',
              width: '100%',
              boxSizing: 'border-box',
              lineHeight: '1.4'
            }}>
              {step}
            </div>
            {index < path.length - 1 && (
              <div style={{ width: '100%', textAlign: 'center', color: '#fadb14', fontSize: '12px', margin: '4px 0' }}>
                👇 logika inferensi akademik
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}