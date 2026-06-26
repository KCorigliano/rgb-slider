import React, { Component } from 'react';
import './App.css';
import ColorRow from './components/ColorRow/ColorRow';

class App extends Component {
  state = {
    r: 0,
    g: 0,
    b: 0
  };

  render() {
    const { r, g, b } = this.state;

    return (
      <div className="App">
        <div style={{ display: 'flex', alignItems: 'center', gap: '40px', padding: '40px'}}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <ColorRow label="R" value={r} onChange={(value) => this.setState({ r: value })} />
            <ColorRow label="G" value={g} onChange={(value) => this.setState({ g: value })} />
            <ColorRow label="B" value={b} onChange={(value) => this.setState({ b: value })} />
          </div>

          <div 
            style={{ 
              backgroundColor: `rgb(${r}, ${g}, ${b})`,
              width: '200px',
              height: '200px',
              borderRadius: '12px',
              border: '2px solid black',
            }}
          />
          
        </div>
      </div>
    );
  }
}

export default App;