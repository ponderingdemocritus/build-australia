import React from 'react';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { dailyFeesByState } from '../../data/childcare-data';
import L from 'leaflet';

// GeoJSON data for Australian states
import geoJsonData from '../../data/australian-states.json';

import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

// To fix the issue with marker icons
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl,
    iconUrl,
    shadowUrl
});


const AustraliaMap = () => {
  const position = [-25.2744, 133.7751]; // Coordinates for the center of Australia

  const getColor = (fee) => {
    return fee > 125 ? '#800026' :
           fee > 120  ? '#BD0026' :
           fee > 115  ? '#E31A1C' :
           fee > 110  ? '#FC4E2A' :
                      '#FFEDA0';
  };

  const style = (feature) => {
    const stateName = feature.properties.STATE_NAME;
    const feeData = dailyFeesByState.find(s => s.state === stateName);
    const fee = feeData ? feeData.fee : 0;
    return {
      fillColor: getColor(fee),
      weight: 2,
      opacity: 1,
      color: 'white',
      dashArray: '3',
      fillOpacity: 0.7
    };
  };

  return (
    <MapContainer center={position} zoom={4} style={{ height: '500px', width: '100%' }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      <GeoJSON data={geoJsonData} style={style} />
    </MapContainer>
  );
}

export default AustraliaMap;
