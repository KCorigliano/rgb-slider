import React from 'react';
import Slider from '../slider/Slider';

const ColorRow = ({ label, value, onChange }) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
      <span style={{ width: '15px', fontWeight: 'bold' }}>{label}</span>
      <Slider value={value} onChange={onChange} />
      <div className="value-box">{value}</div>
    </div>
  );
};

export default ColorRow;