import React, { useState } from 'react';
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';
import { fmtUSD, SKU_LABELS, SKU_COLORS } from '../lib/constants.js';

const GEO_URL = 'https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json';

// State FIPS → abbreviation mapping
const FIPS_TO_ABBR = {
  '01':'AL','02':'AK','04':'AZ','05':'AR','06':'CA','08':'CO','09':'CT','10':'DE',
  '11':'DC','12':'FL','13':'GA','15':'HI','16':'ID','17':'IL','18':'IN','19':'IA',
  '20':'KS','21':'KY','22':'LA','23':'ME','24':'MD','25':'MA','26':'MI','27':'MN',
  '28':'MS','29':'MO','30':'MT','31':'NE','32':'NV','33':'NH','34':'NJ','35':'NM',
  '36':'NY','37':'NC','38':'ND','39':'OH','40':'OK','41':'OR','42':'PA','44':'RI',
  '45':'SC','46':'SD','47':'TN','48':'TX','49':'UT','50':'VT','51':'VA','53':'WA',
  '54':'WV','55':'WI','56':'WY','72':'PR',
};

// State centroids [lat, lon] for bubble placement
const STATE_COORDS = {
  AL:[32.8,-86.8],AK:[64.2,-153.4],AZ:[34.3,-111.1],AR:[34.8,-92.2],CA:[36.8,-119.4],
  CO:[39.0,-105.5],CT:[41.6,-72.7],DE:[38.9,-75.5],FL:[27.8,-81.6],GA:[32.7,-83.4],
  HI:[20.9,-157.0],ID:[44.4,-114.6],IL:[40.0,-89.2],IN:[39.8,-86.1],IA:[42.0,-93.2],
  KS:[38.5,-98.4],KY:[37.5,-85.3],LA:[31.2,-91.8],ME:[45.4,-69.0],MD:[39.0,-76.8],
  MA:[42.2,-71.5],MI:[44.3,-85.4],MN:[46.4,-93.1],MS:[32.7,-89.7],MO:[38.5,-92.5],
  MT:[47.0,-110.0],NE:[41.5,-99.9],NV:[39.3,-116.6],NH:[43.7,-71.6],NJ:[40.1,-74.5],
  NM:[34.8,-106.2],NY:[42.9,-75.5],NC:[35.6,-79.4],ND:[47.5,-100.4],OH:[40.4,-82.7],
  OK:[35.6,-96.9],OR:[43.9,-120.6],PA:[40.6,-77.2],RI:[41.7,-71.5],SC:[33.8,-80.9],
  SD:[44.4,-100.3],TN:[35.9,-86.4],TX:[31.5,-99.3],UT:[39.4,-111.1],VT:[44.1,-72.7],
  VA:[37.8,-79.4],WA:[47.4,-120.4],WV:[38.9,-80.4],WI:[44.6,-89.6],WY:[42.8,-107.3],
  DC:[38.9,-77.0],PR:[18.2,-66.6],
};

function TooltipCard({ data }) {
  if (!data) return null;
  return (
    <div
      className="pointer-events-none fixed z-50 shadow-2xl rounded-2xl overflow-hidden"
      style={{ left: data.x, top: data.y, minWidth: 210, maxWidth: 280 }}
    >
      <div className="bg-[#fbae17] px-4 py-3">
        <div className="font-extrabold text-[#251174] text-base">
          {data.state}{data.topCity ? ` · ${data.topCity}` : ''}
        </div>
        <div className="text-sm font-bold text-[#251174] mt-0.5">
          {data.orders.toLocaleString()} units&nbsp;&nbsp;|&nbsp;&nbsp;{fmtUSD(data.sales)}
        </div>
      </div>
      <div className="bg-white px-4 py-3 space-y-1">
        {(data.skus || []).map((sk) => (
          <div key={sk.sku} className="flex justify-between items-center text-xs py-0.5 border-b border-gray-50">
            <span className="flex items-center gap-1.5 text-gray-700">
              <span
                className="inline-block w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ background: SKU_COLORS[sk.sku] || '#ccc' }}
              />
              {SKU_LABELS[sk.sku] || sk.sku}
            </span>
            <b className="text-[#251174]">{sk.qty}</b>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function USMap({ geoData }) {
  const [tooltip, setTooltip] = useState(null);

  const geoMap = {};
  (geoData || []).forEach((g) => { geoMap[g.state] = g; });
  const maxOrders = Math.max(...(geoData || []).map((g) => g.orders), 1);

  const handleMouseMove = (e, stateData) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const tw = 250, th = 200, pad = 14;
    let tx = e.clientX + pad;
    let ty = e.clientY + pad;
    if (tx + tw > vw - pad) tx = e.clientX - tw - pad;
    if (ty + th > vh - pad) ty = e.clientY - th - pad;
    setTooltip({ ...stateData, x: tx, y: ty });
  };

  return (
    <div className="card">
      <h2 className="card-title">Sales by Location</h2>

      <div className="rounded-xl overflow-hidden border border-gray-100" style={{ height: 480 }}>
        <ComposableMap
          projection="geoAlbersUsa"
          projectionConfig={{ scale: 900 }}
          width={900}
          height={480}
          style={{ width: '100%', height: '100%' }}
        >
          <Geographies geography={GEO_URL}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const abbr = FIPS_TO_ABBR[geo.id];
                const hasData = abbr && geoMap[abbr];
                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill={hasData ? '#e8e4f8' : '#f3f4f6'}
                    stroke="#d1d5db"
                    strokeWidth={0.5}
                    style={{
                      default: { outline: 'none' },
                      hover: { outline: 'none', fill: hasData ? '#c5bcee' : '#e9e9e9' },
                      pressed: { outline: 'none' },
                    }}
                  />
                );
              })
            }
          </Geographies>

          {(geoData || []).map((g) => {
            const coords = STATE_COORDS[g.state];
            if (!coords) return null;
            const radius = Math.max(6, Math.sqrt(g.orders / maxOrders) * 32);
            return (
              <Marker
                key={g.state}
                coordinates={[coords[1], coords[0]]}
                onMouseMove={(e) => handleMouseMove(e, g)}
                onMouseLeave={() => setTooltip(null)}
              >
                <circle
                  r={radius}
                  fill="rgba(251,174,23,0.85)"
                  stroke="rgba(251,174,23,0.3)"
                  strokeWidth={6}
                  style={{ cursor: 'pointer' }}
                />
              </Marker>
            );
          })}
        </ComposableMap>
      </div>

      {/* Ranked Table */}
      <div className="mt-6 overflow-x-auto">
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>State</th>
              <th>Units</th>
              <th>Gross Sales</th>
              <th>Top City</th>
              <th>Top SKU</th>
            </tr>
          </thead>
          <tbody>
            {(geoData || []).map((g, i) => {
              const topSku = g.skus?.[0];
              return (
                <tr key={g.state}>
                  <td className="text-gray-400 text-xs">{i + 1}</td>
                  <td className="font-bold text-[#251174]">{g.state}</td>
                  <td>{g.orders.toLocaleString()}</td>
                  <td className="font-semibold">{fmtUSD(g.sales)}</td>
                  <td className="text-gray-500 text-xs">{g.topCity}</td>
                  <td>
                    {topSku && (
                      <span className="flex items-center gap-1.5 text-xs">
                        <span
                          className="inline-block w-2.5 h-2.5 rounded-full flex-shrink-0"
                          style={{ background: SKU_COLORS[topSku.sku] || '#ccc' }}
                        />
                        {SKU_LABELS[topSku.sku] || topSku.sku}
                        <span className="text-gray-400">({topSku.qty})</span>
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <TooltipCard data={tooltip} />
    </div>
  );
}
