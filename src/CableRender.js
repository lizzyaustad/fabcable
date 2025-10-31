import React from "react";

import {
  CABLE_SVG,
  ETHERNET_SVG
} from './constants';

const CableRender = ({cable}) => {
  return(
    <div>
      <svg fill={cable.cableColor} height="200px" width="200px" viewBox="0 0 503.607 503.607">
        <g><path d={ETHERNET_SVG}/></g>
      </svg>

      <div style={{float: 'right'}}>
        <svg fill={cable.cableColor} height="200px" width="200px" viewBox="0 0 503.607 503.607">
          <g><path d={ETHERNET_SVG}/></g>
        </svg>
      </div>

      <svg fill={cable.cableColor} viewBox="0 0 503.607 503.607">
        <g>
          <rect x='100' y='0' fill={cable.cableColor} width='20' height='120' />
          <rect x='100' y='120' fill={cable.cableColor} width='300' height='20' />
          <rect x='380' y='0' fill={cable.cableColor} width='20' height='120' />
          <text x='200' y='135' fill={cable.labelColor}>{cable.label}</text>
        </g>
      </svg>
    </div>
  )
};

export default CableRender;