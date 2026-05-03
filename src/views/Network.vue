<template>
  <div class="network-container">

    <div class="network-header">
      <div class="metric-card">
        <span class="label">GLOBAL NET PROFIT</span>
        <div class="value gold-text">14.2k <small>G/hr</small></div>
        <div class="trend-sub">Operational Income</div>
      </div>
      <div class="metric-card">
        <span class="label">NETWORK EFFICIENCY</span>
        <div class="value" :class="getEffColor(72)">72%</div>
        <div class="progress-mini"><div class="fill" :style="{ width: '72%', backgroundColor: '#fbbf24' }"></div></div>
      </div>
      <div class="metric-card">
        <span class="label">LOGISTICS LOAD</span>
        <div class="value">8 <small>/ 12 Caravans</small></div>
        <div class="trend-sub text-blue">Active Transport Units</div>
      </div>
    </div>

    <div class="panel-main">
      <div class="panel-top">
        <h3 class="panel-title">Production Throughput</h3>
        <div class="data-mode-tag">REAL-TIME DATA</div>
      </div>

      <table class="diagnostic-table">
        <thead>
          <tr>
            <th>Resource</th>
            <th>Throughput (Actual / Potential)</th>
            <th style="width: 250px">Efficiency Rating</th>
            <th>Volume Delta</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="res-info">
              <span class="icon">🪵</span>
              <span class="name">Wood</span>
            </td>
            <td class="val-cell">
              <span class="text-green">150</span> <span class="divider">/</span> 150 <small>u/m</small>
            </td>
            <td>
              <div class="eff-bar"><div class="eff-fill green" style="width: 100%"></div></div>
              <span class="eff-num text-green">100% Capacity</span>
            </td>
            <td class="text-green">+150/m</td>
          </tr>

          <tr>
            <td class="res-info">
              <span class="icon">🔩</span>
              <span class="name">Metal</span>
            </td>
            <td class="val-cell">
              <span class="text-red">12</span> <span class="divider">/</span> 60 <small>u/m</small>
            </td>
            <td>
              <div class="eff-bar"><div class="eff-fill red" style="width: 20%"></div></div>
              <span class="eff-num text-red">20% Capacity</span>
            </td>
            <td class="text-red">-48/m Loss</td>
          </tr>

          <tr>
            <td class="res-info">
              <span class="icon">🌾</span>
              <span class="name">Grain</span>
            </td>
            <td class="val-cell">
              <span class="text-yellow">80</span> <span class="divider">/</span> 200 <small>u/m</small>
            </td>
            <td>
              <div class="eff-bar"><div class="eff-fill yellow" style="width: 40%"></div></div>
              <span class="eff-num text-yellow">40% Capacity</span>
            </td>
            <td class="text-yellow">-120/m Loss</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="network-footer">
      <div class="footer-panel full-width">
        <h4 class="small-title">Logistics Pipeline</h4>
        <div class="transit-grid">
          <div class="transit-row">
            <div class="transit-meta">
              <span>Oakhaven ➔ Riverend</span>
              <span class="text-blue">60%</span>
            </div>
            <div class="transit-bar"><div class="fill" style="width: 60%"></div></div>
            <div class="transit-payload">100x Wood</div>
          </div>
          <div class="transit-row">
            <div class="transit-meta">
              <span>Riverend ➔ Ironridge</span>
              <span class="text-blue">22%</span>
            </div>
            <div class="transit-bar"><div class="fill" style="width: 22%"></div></div>
            <div class="transit-payload">45x Metal</div>
          </div>
          <div class="transit-row">
            <div class="transit-meta">
              <span>Riverend ➔ Ironridge</span>
              <span class="text-blue">22%</span>
            </div>
            <div class="transit-bar"><div class="fill" style="width: 22%"></div></div>
            <div class="transit-payload">45x Metal</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const getEffColor = (val) => {
  if (val > 80) return 'text-green';
  if (val > 40) return 'text-yellow';
  return 'text-red';
}
</script>

<style scoped>
.network-container {
  display: flex;
  flex-direction: column;
  gap: 24px;
  color: #94a3b8;
  padding: 10px;
  background: #0f111a;
}

/* Macro Metrics */
.network-header {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.metric-card {
  background: #1a1f2c;
  border: 1px solid #2e3440;
  padding: 20px;
  border-radius: 4px;
}
.label { font-size: 0.65rem; color: #64748b; letter-spacing: 1px; font-weight: bold; }
.value { font-size: 1.6rem; font-weight: bold; margin: 8px 0; color: white; }
.trend-sub { font-size: 0.7rem; color: #475569; }
.progress-mini { height: 4px; background: #0f111a; border-radius: 2px; overflow: hidden; }

/* Diagnostic Panel */
.panel-main {
  background: #1a1f2c;
  border: 1px solid #2e3440;
  border-radius: 4px;
}
.panel-top {
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #2e3440;
}
.panel-title { margin: 0; font-size: 0.85rem; color: #fff; letter-spacing: 0.5px; }
.data-mode-tag { font-size: 0.6rem; background: #0f111a; padding: 4px 8px; border-radius: 4px; color: #3b82f6; border: 1px solid #1e3a8a; }

.diagnostic-table { width: 100%; border-collapse: collapse; font-size: 0.85rem; }
.diagnostic-table th { text-align: left; padding: 16px; color: #64748b; background: rgba(0,0,0,0.2); font-size: 0.75rem; text-transform: uppercase; }
.diagnostic-table td { padding: 16px; border-bottom: 1px solid #2e3440; }

.res-info { display: flex; align-items: center; gap: 12px; }
.res-info .icon { font-size: 1.2rem; }
.res-info .name { font-weight: bold; color: #fff; }

.divider { color: #475569; margin: 0 4px; }
.eff-bar { height: 6px; background: #0f111a; border-radius: 3px; margin-bottom: 6px; overflow: hidden; width: 100%; }
.eff-fill { height: 100%; }
.eff-num { font-size: 0.7rem; font-weight: bold; text-transform: uppercase; }

/* Helpers */
.text-green { color: #22c55e; }
.text-red { color: #ef4444; }
.text-yellow { color: #fbbf24; }
.text-blue { color: #3b82f6; }
.gold-text { color: #fbbf24; }

.eff-fill.green { background: #22c55e; }
.eff-fill.red { background: #ef4444; }
.eff-fill.yellow { background: #fbbf24; }

/* Footer */
.network-footer { display: flex; flex-direction: column; }
.footer-panel { background: #1a1f2c; border: 1px solid #2e3440; padding: 20px; border-radius: 4px; }
.small-title { margin: 0 0 16px 0; font-size: 0.75rem; color: #64748b; text-transform: uppercase; }

.transit-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; }
.transit-row { margin-bottom: 8px; }
.transit-meta { display: flex; justify-content: space-between; font-size: 0.75rem; margin-bottom: 6px; color: #fff; }
.transit-bar { height: 4px; background: #0f111a; border-radius: 2px; overflow: hidden; }
.transit-bar .fill { height: 100%; background: #3b82f6; }
.transit-payload { font-size: 0.7rem; color: #475569; margin-top: 4px; }
</style>
