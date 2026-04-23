const DEFAULT_LOCATION = {
  label: "Vienna, Austria",
  lng: 16.3738,
  lat: 48.2082,
};

const EUROPE_BOUNDS = [
  [-12.5, 34.5],
  [36.5, 72.5],
];

const PRESETS = {
  vienna: { label: "Vienna, Austria", lng: 16.3738, lat: 48.2082 },
  salzburg: { label: "Salzburg, Austria", lng: 13.055, lat: 47.8095 },
  paris: { label: "Paris, France", lng: 2.3522, lat: 48.8566 },
  prague: { label: "Prague, Czechia", lng: 14.4378, lat: 50.0755 },
};

const MUSICIANS = [
  {
    id: "mozart",
    name: "Wolfgang Amadeus Mozart",
    city: "Salzburg",
    country: "Austria",
    lng: 13.055,
    lat: 47.8095,
    era: "Classical",
    years: "1756-1791",
    blurb: "奧地利作曲家，神童代表，對歌劇、交響曲與協奏曲影響極大。",
    works: ["The Magic Flute", "Symphony No. 40", "Eine kleine Nachtmusik"],
    audio: "可放入你們自己的演奏錄音或授權片段。",
  },
  {
    id: "beethoven",
    name: "Ludwig van Beethoven",
    city: "Vienna",
    country: "Austria",
    lng: 16.3738,
    lat: 48.2082,
    era: "Classical / Romantic",
    years: "1770-1827",
    blurb: "長居維也納，作品連接古典到浪漫時期，是最適合做主視覺卡片的人物之一。",
    works: ["Symphony No. 5", "Symphony No. 9", "Moonlight Sonata"],
    audio: "可接你們音樂系自錄版本，點擊城市後直接播放。",
  },
  {
    id: "schubert",
    name: "Franz Schubert",
    city: "Vienna",
    country: "Austria",
    lng: 16.38,
    lat: 48.21,
    era: "Late Classical / Early Romantic",
    years: "1797-1828",
    blurb: "歌曲與室內樂極具代表性，適合搭配文本、歌詞與情緒標籤做互動導覽。",
    works: ["Ave Maria", "Winterreise", "Symphony No. 8"],
    audio: "可搭配樂曲片段、歌詞翻譯與演出說明。",
  },
  {
    id: "strauss-ii",
    name: "Johann Strauss II",
    city: "Vienna",
    country: "Austria",
    lng: 16.37,
    lat: 48.203,
    era: "Romantic",
    years: "1825-1899",
    blurb: "圓舞曲代表人物，若做美感導向介面，很適合當動畫與節奏互動的入口。",
    works: ["The Blue Danube", "Tales from the Vienna Woods"],
    audio: "可放演奏版本、舞曲節奏視覺化。",
  },
  {
    id: "bach",
    name: "Johann Sebastian Bach",
    city: "Leipzig",
    country: "Germany",
    lng: 12.3731,
    lat: 51.3397,
    era: "Baroque",
    years: "1685-1750",
    blurb: "適合做音樂結構展示，例如賦格、對位與主題變形。",
    works: ["Brandenburg Concertos", "Goldberg Variations", "Mass in B minor"],
    audio: "可結合譜面滾動或和聲分析。",
  },
  {
    id: "chopin",
    name: "Frédéric Chopin",
    city: "Warsaw",
    country: "Poland",
    lng: 21.0122,
    lat: 52.2297,
    era: "Romantic",
    years: "1810-1849",
    blurb: "鋼琴作品為主，地圖互動可連動情緒分類與演奏難度。",
    works: ["Nocturnes", "Polonaises", "Ballades"],
    audio: "適合配學生自己的鋼琴錄音版本。",
  },
  {
    id: "vivaldi",
    name: "Antonio Vivaldi",
    city: "Venice",
    country: "Italy",
    lng: 12.3155,
    lat: 45.4408,
    era: "Baroque",
    years: "1678-1741",
    blurb: "如果地圖要做旅遊感或博物館感，威尼斯與四季會是很強的入口。",
    works: ["The Four Seasons", "Gloria"],
    audio: "可做季節主題切換與背景動畫。",
  },
  {
    id: "dvorak",
    name: "Antonin Dvorak",
    city: "Prague",
    country: "Czechia",
    lng: 14.4378,
    lat: 50.0755,
    era: "Romantic",
    years: "1841-1904",
    blurb: "民族色彩強烈，適合在地圖上連動地方文化與旋律特徵。",
    works: ["Symphony No. 9", "Slavonic Dances"],
    audio: "可搭配民族主題的音樂播放。",
  },
  {
    id: "debussy",
    name: "Claude Debussy",
    city: "Paris",
    country: "France",
    lng: 2.3522,
    lat: 48.8566,
    era: "Impressionism",
    years: "1862-1918",
    blurb: "如果前端想做漂亮，Debussy 這種印象派人物非常適合拿來做視覺語言。",
    works: ["Clair de Lune", "La Mer", "Prelude to the Afternoon of a Faun"],
    audio: "可搭配柔和配色與聲音波形互動。",
  },
];

const map = new maplibregl.Map({
  container: "map",
  style: {
    version: 8,
    sources: {
      osm: {
        type: "raster",
        tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
        tileSize: 256,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      },
    },
    layers: [
      {
        id: "background",
        type: "background",
        paint: {
          "background-color": "#f6f0e1",
        },
      },
      {
        id: "osm-raster",
        type: "raster",
        source: "osm",
      },
    ],
  },
  center: [DEFAULT_LOCATION.lng, DEFAULT_LOCATION.lat],
  zoom: 4.7,
  minZoom: 3,
  maxZoom: 14,
  maxBounds: EUROPE_BOUNDS,
});

map.addControl(new maplibregl.NavigationControl(), "top-right");
map.addControl(new maplibregl.ScaleControl({ maxWidth: 140, unit: "metric" }));

const lngInput = document.getElementById("lng-input");
const latInput = document.getElementById("lat-input");
const labelInput = document.getElementById("label-input");
const applyButton = document.getElementById("apply-location");
const resetButton = document.getElementById("reset-austria");
const currentLocationName = document.getElementById("current-location-name");
const currentCoords = document.getElementById("current-coords");
const nearestList = document.getElementById("nearest-list");
const modal = document.getElementById("musician-modal");
const modalContent = document.getElementById("modal-content");
const closeModalButton = document.getElementById("close-modal");

let selectedLocation = { ...DEFAULT_LOCATION };

const markerNode = document.createElement("button");
markerNode.className = "selected-marker";
markerNode.type = "button";
markerNode.title = "點我查看音樂家資訊";
markerNode.setAttribute("aria-label", "Open musician panel");
markerNode.textContent = "♪";

const selectedPopup = new maplibregl.Popup({
  closeButton: false,
  closeOnClick: false,
  offset: 26,
});

const selectedMarker = new maplibregl.Marker({
  element: markerNode,
  anchor: "bottom",
})
  .setLngLat([selectedLocation.lng, selectedLocation.lat])
  .setPopup(selectedPopup)
  .addTo(map);

function toGeoJSON(features) {
  return {
    type: "FeatureCollection",
    features: features.map((item) => ({
      type: "Feature",
      geometry: {
        type: "Point",
        coordinates: [item.lng, item.lat],
      },
      properties: {
        id: item.id,
        name: item.name,
        city: item.city,
        country: item.country,
        era: item.era,
      },
    })),
  };
}

function formatCoord(value) {
  return Number(value).toFixed(4);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function haversineKm(lng1, lat1, lng2, lat2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const earthRadiusKm = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * earthRadiusKm * Math.asin(Math.sqrt(a));
}

function getNearestMusicians(lng, lat, take = 3) {
  return MUSICIANS.map((musician) => ({
    ...musician,
    distanceKm: haversineKm(lng, lat, musician.lng, musician.lat),
  }))
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, take);
}

function updateNearestList() {
  const nearest = getNearestMusicians(selectedLocation.lng, selectedLocation.lat, 3);
  nearestList.innerHTML = nearest
    .map(
      (item) => `
        <li>
          <span class="nearest-title">${escapeHtml(item.name)}</span>
          <span class="nearest-distance">
            ${escapeHtml(item.city)}, ${escapeHtml(item.country)} / 約 ${item.distanceKm.toFixed(0)} km
          </span>
        </li>
      `,
    )
    .join("");
}

function updateSelectedPopup() {
  selectedPopup.setHTML(`
    <p class="popup-title">${escapeHtml(selectedLocation.label)}</p>
    <p class="popup-copy">
      Lng ${formatCoord(selectedLocation.lng)} / Lat ${formatCoord(selectedLocation.lat)}<br />
      點擊音符 icon 查看附近音樂家資訊
    </p>
  `);
  selectedMarker.togglePopup();
  if (!selectedMarker.isPopupOpen()) {
    selectedMarker.togglePopup();
  }
}

function syncSidebar() {
  currentLocationName.textContent = selectedLocation.label;
  currentCoords.textContent = `Lng ${formatCoord(selectedLocation.lng)} / Lat ${formatCoord(selectedLocation.lat)}`;
}

function moveSelectedLocation(nextLocation) {
  selectedLocation = {
    label: nextLocation.label,
    lng: Number(nextLocation.lng),
    lat: Number(nextLocation.lat),
  };

  lngInput.value = formatCoord(selectedLocation.lng);
  latInput.value = formatCoord(selectedLocation.lat);
  labelInput.value = selectedLocation.label;

  selectedMarker.setLngLat([selectedLocation.lng, selectedLocation.lat]);
  updateSelectedPopup();
  updateNearestList();
  syncSidebar();

  map.flyTo({
    center: [selectedLocation.lng, selectedLocation.lat],
    zoom: Math.max(map.getZoom(), 5.5),
    essential: true,
  });
}

function renderMusicianModal(title, subtitle, copy, works, sidebarHtml) {
  modalContent.innerHTML = `
    <div class="modal-grid">
      <article class="hero-card">
        <div class="tag-row">
          <span class="tag">MapLibre Marker</span>
          <span class="tag">GeoJSON Layer</span>
          <span class="tag">Popup + Modal</span>
        </div>
        <h2 id="modal-title" class="modal-title">${title}</h2>
        <p class="sub-title">${subtitle}</p>
        <p class="modal-copy">${copy}</p>
        <div class="mini-card">
          <h4>代表作</h4>
          <ul class="works-list">${works}</ul>
        </div>
      </article>
      <aside class="detail-card">
        ${sidebarHtml}
      </aside>
    </div>
  `;

  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
}

function openNearestMusicianModal() {
  const nearest = getNearestMusicians(selectedLocation.lng, selectedLocation.lat, 3);
  const top = nearest[0];
  const worksHtml = top.works.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  const sidebarHtml = `
    <h4>展示位置</h4>
    <p class="musician-meta">
      ${escapeHtml(selectedLocation.label)}<br />
      Lng ${formatCoord(selectedLocation.lng)} / Lat ${formatCoord(selectedLocation.lat)}
    </p>
    <h4>最近的 3 位音樂家</h4>
    <ul class="works-list">
      ${nearest
        .map(
          (item) => `
            <li>
              <strong>${escapeHtml(item.name)}</strong><br />
              ${escapeHtml(item.city)}, ${escapeHtml(item.country)} / ${item.distanceKm.toFixed(0)} km
            </li>
          `,
        )
        .join("")}
    </ul>
    <div class="mini-card">
      <h4>音訊素材提示</h4>
      <p class="music-note">${escapeHtml(top.audio)}</p>
    </div>
  `;

  renderMusicianModal(
    escapeHtml(top.name),
    `${escapeHtml(top.city)}, ${escapeHtml(top.country)} / ${escapeHtml(top.era)} / ${escapeHtml(top.years)}`,
    `${escapeHtml(top.blurb)} 這裡示範的是：使用你輸入的經緯度，找出最近的音樂家，並把資訊放進另一個畫面。`,
    worksHtml,
    sidebarHtml,
  );
}

function openSpecificMusicianModal(musicianId) {
  const musician = MUSICIANS.find((item) => item.id === musicianId);
  if (!musician) return;

  const distance = haversineKm(
    selectedLocation.lng,
    selectedLocation.lat,
    musician.lng,
    musician.lat,
  );

  renderMusicianModal(
    escapeHtml(musician.name),
    `${escapeHtml(musician.city)}, ${escapeHtml(musician.country)} / ${escapeHtml(musician.era)} / ${escapeHtml(musician.years)}`,
    escapeHtml(musician.blurb),
    musician.works.map((item) => `<li>${escapeHtml(item)}</li>`).join(""),
    `
      <h4>與目前位置的距離</h4>
      <p class="musician-meta">${distance.toFixed(0)} km</p>
      <h4>目前位置</h4>
      <p class="musician-meta">
        ${escapeHtml(selectedLocation.label)}<br />
        Lng ${formatCoord(selectedLocation.lng)} / Lat ${formatCoord(selectedLocation.lat)}
      </p>
      <div class="mini-card">
        <h4>音訊素材提示</h4>
        <p class="music-note">${escapeHtml(musician.audio)}</p>
      </div>
    `,
  );
}

function closeModal() {
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
}

map.on("load", () => {
  map.addSource("musicians", {
    type: "geojson",
    data: toGeoJSON(MUSICIANS),
  });

  map.addLayer({
    id: "musician-points",
    type: "circle",
    source: "musicians",
    paint: {
      "circle-radius": 8,
      "circle-color": "#ab3d2d",
      "circle-stroke-width": 2,
      "circle-stroke-color": "#fff7ef",
    },
  });

  map.addLayer({
    id: "musician-labels",
    type: "symbol",
    source: "musicians",
    layout: {
      "text-field": ["get", "name"],
      "text-size": 11,
      "text-offset": [0, 1.2],
      "text-anchor": "top",
    },
    paint: {
      "text-color": "#3f3322",
      "text-halo-color": "#fffaf2",
      "text-halo-width": 1.2,
    },
    minzoom: 5.2,
  });

  map.on("click", "musician-points", (event) => {
    const feature = event.features?.[0];
    if (!feature) return;
    openSpecificMusicianModal(feature.properties.id);
  });

  map.on("mouseenter", "musician-points", () => {
    map.getCanvas().style.cursor = "pointer";
  });

  map.on("mouseleave", "musician-points", () => {
    map.getCanvas().style.cursor = "";
  });

  updateSelectedPopup();
  updateNearestList();
  syncSidebar();
});

markerNode.addEventListener("click", openNearestMusicianModal);

applyButton.addEventListener("click", () => {
  const lng = Number(lngInput.value);
  const lat = Number(latInput.value);
  const label = labelInput.value.trim() || "Custom location";

  if (!Number.isFinite(lng) || !Number.isFinite(lat)) {
    window.alert("請輸入有效的經緯度數字。");
    return;
  }

  moveSelectedLocation({ lng, lat, label });
});

resetButton.addEventListener("click", () => {
  moveSelectedLocation(DEFAULT_LOCATION);
});

document.querySelectorAll("[data-preset]").forEach((button) => {
  button.addEventListener("click", () => {
    moveSelectedLocation(PRESETS[button.dataset.preset]);
  });
});

closeModalButton.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  const target = event.target;
  if (target instanceof HTMLElement && target.dataset.closeModal === "true") {
    closeModal();
  }
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});
