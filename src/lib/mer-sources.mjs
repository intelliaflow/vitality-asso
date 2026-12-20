// Open-Meteo requests behind the "La mer" panel. Plain JS so that both the
// build script (Node) and the page script can import it.
// Villerville sits at about 49.40 N, 0.13 E. The sea point is a little offshore so
// the marine model picks a sea cell. Brest is the French reference port for tide
// coefficients (coefficient 100 = mean spring range at Brest, 6.10 m).

export const POINT_METEO = { lat: 49.40, lon: 0.13 };
export const POINT_MER = { lat: 49.43, lon: 0.12 };
export const POINT_BREST = { lat: 48.33, lon: -4.62 };

const commun = 'timezone=Europe%2FParis&timeformat=unixtime&past_days=1&forecast_days=7';

export const URL_METEO =
  `https://api.open-meteo.com/v1/forecast?latitude=${POINT_METEO.lat}&longitude=${POINT_METEO.lon}` +
  `&hourly=temperature_2m,weather_code,wind_speed_10m,wind_direction_10m,wind_gusts_10m,is_day&${commun}`;

export const URL_MER =
  `https://marine-api.open-meteo.com/v1/marine?latitude=${POINT_MER.lat},${POINT_BREST.lat}` +
  `&longitude=${POINT_MER.lon},${POINT_BREST.lon}&hourly=sea_level_height_msl&${commun}`;
