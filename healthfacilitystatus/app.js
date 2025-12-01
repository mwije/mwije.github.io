// --- Load the sample dataset ---
async function loadData() {
    const res = await fetch("data/sample_points.geojson");
    const geojson = await res.json();
  
    return {
      data: geojson.features.map(f => ({
        ...f.properties,
        ...f.geometry
      })),
      info: {
        label: "Sample Points",
        id: "sample_points"
      }
    };
  }
  
  // --- Render Kepler.gl ---
  async function init() {
    const kepler = window.kepler;
    const KeplerGl = kepler.KeplerGl;
  
    const container = document.getElementById("app");
  
    // Create React root
    const root = ReactDOM.createRoot(container);
  
    // Load dataset
    const dataset = await loadData();
  
    root.render(
      React.createElement(KeplerGl, {
        id: "map",
        mapboxApiAccessToken: "not-needed",
        width: window.innerWidth,
        height: window.innerHeight,
        getState: () => ({
          visState: {
            datasets: {
              [dataset.info.id]: {
                ...dataset,
                data: {
                  fields: Object.keys(dataset.data[0]).map(key => ({name:key, type:"real"})),
                  rows: dataset.data.map(row => Object.values(row))
                }
              }
            }
          }
        })
      })
    );
  }
  
  init();
  