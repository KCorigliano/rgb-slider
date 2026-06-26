import React from 'react';
import Slider from 'rc-slider';
import 'rc-slider/assets/index.css'; 

const CustomSlider = ({ value, onChange }) => {
  return (
    <div style={{ width: '200px' }}>
      <Slider 
        min={0} 
        max={255} 
        value={value} 
        onChange={onChange} 
      />
    </div>
  );
};

export default CustomSlider;