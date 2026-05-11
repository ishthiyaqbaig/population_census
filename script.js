// Interactive world population map (Leaflet + sample data)
(async function(){
  // Check Leaflet loaded
  if(typeof L === 'undefined'){
    const el = document.getElementById('map');
    el.innerHTML = '<div style="padding:16px;color:#900;background:#fff6f6;border-radius:6px">Error: Leaflet failed to load. Check your internet connection or CDN access.</div>';
    return;
  }

  const map = L.map('map').setView([20,0], 2);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
    maxZoom: 19, attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  const data = await fetch('data/population.json').then(r=>r.json());

  // utility: format number
  const fmt = n => n.toLocaleString();

  // color scale by population (simple)
  function getColor(pop){
    const p = pop/1500000000; // normalize to ~0-1
    const r = Math.floor(255 * Math.min(1, p*1.8));
    const g = Math.floor(170 + 85*(1-p));
    const b = Math.floor(60 + 40*(1-p));
    return `rgb(${r},${g},${b})`;
  }

  const markers = [];
  function addMarkers(minPop=0){
    markers.forEach(m=>map.removeLayer(m));
    markers.length=0;
    data.filter(d=>d.population>=minPop).forEach(d=>{
      const radius = Math.max(6, Math.sqrt(d.population)/2000);
      const circle = L.circleMarker([d.lat,d.lng],{
        radius, color:getColor(d.population), fillColor:getColor(d.population), fillOpacity:0.8, weight:1
      }).addTo(map);
      circle.bindPopup(`<strong>${d.country}</strong><br/>Population: ${fmt(d.population)}`);
      markers.push(circle);
    });
  }

  // init markers
  addMarkers(0);

  // control: min population slider
  const minPop = document.getElementById('minPop');
  const minVal = document.getElementById('minVal');
  minPop.addEventListener('input', ()=>{
    const v = parseInt(minPop.value,10);
    minVal.textContent = v.toLocaleString();
    addMarkers(v);
  });

  // search
  const search = document.getElementById('search');
  search.addEventListener('input', ()=>{
    const q = search.value.trim().toLowerCase();
    if(!q){ addMarkers(parseInt(minPop.value,10)); return; }
    markers.forEach(m=>map.removeLayer(m)); markers.length=0;
    data.filter(d=>d.country.toLowerCase().includes(q) && d.population>=parseInt(minPop.value,10)).forEach(d=>{
      const radius = Math.max(6, Math.sqrt(d.population)/2000);
      const circle = L.circleMarker([d.lat,d.lng],{
        radius, color:'#ff9800', fillColor:'#ff9800', fillOpacity:0.9, weight:1
      }).addTo(map);
      circle.bindPopup(`<strong>${d.country}</strong><br/>Population: ${fmt(d.population)}`);
      markers.push(circle);
      circle.openPopup();
      map.setView([d.lat,d.lng],4);
    });
  });

})();
