import React, { useState } from 'react';
import './App.css';
import Select from 'react-select';

import {
  cableConnectorOptions,
  colorOptions,
  labelPosOptions,
  lengthUnitOptions
} from './constants';
import CableRender from './CableRender';

const defaultCable = {
  sideA: 'ethernet',
  sideB: 'ethernet',
  cableColor: 'blue',
  cableLength: 6,
  cableLengthUnit: 'ft',
  label: 'Laptop Charger',
  labelColor: 'white',
  labelPosition: 'center'
};

const App = () => {
  const [cable, setCable] = useState(defaultCable);
  
  return (
    <div className="App">
      <header className="App-header">
        <h2>Fab Cable</h2>
      </header>
      <div className='content'>
        <div className='left'>
          <div className='select-option'>
            <div className='selection-label'>Side A Connector</div>
            <Select onChange={(newVal) => setCable({...cable, sideA: newVal.value})} value={cableConnectorOptions.find(opt => opt.value === cable.sideA)} options={cableConnectorOptions} />
          </div>

          <div className='select-option'>
            <div className='selection-label'>Cable Color</div>
            <Select onChange={(newVal) => setCable({...cable, cableColor: newVal.value})} value={colorOptions.find(opt => opt.value === cable.cableColor)} options={colorOptions} />
          </div>

          <div className='select-option'>
            <div className='selection-label'>Length</div>
            <input value={cable.cableLength} />
          </div>

          <div className='select-option'>
            <div className='selection-label'>Length (unit) </div>
            <Select onChange={(newVal) => setCable({...cable, cableLength: newVal.value})} value={lengthUnitOptions.find(opt => opt.value === cable.cableLengthUnit)} options={lengthUnitOptions} />
          </div>
        </div>

        <div className='center'>
          <CableRender cable={cable} />
        </div>

        <div className='right'>
          <div className='select-option'>
            <div className='selection-label'>Side B Connector</div>
              <Select value={cableConnectorOptions.find(opt => opt.value === cable.sideB)} options={cableConnectorOptions} />
            </div>

          <div className='select-option'>
            <div className='selection-label'>Label</div>
            <input onChange={(event) => setCable({...cable, label: event.target.value})} value={cable.label} />
          </div>

          <div className='select-option'>
            <div className='selection-label'>Label Position</div>
            <Select value={labelPosOptions.find(opt => opt.value === cable.labelPosition)} options={labelPosOptions} />
          </div>

          <div className='select-option'>
            <div className='selection-label'>Label Color</div>
            <Select onChange={(newVal) => setCable({...cable, labelColor: newVal.value})} value={colorOptions.find(opt => opt.value === cable.labelColor)} options={colorOptions} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
