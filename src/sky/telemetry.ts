/**
 * The hero readout's telemetry line. Shared by the static HTML (rendered at build time) and the
 * live scene, so the two always agree.
 */
const MU = 398600.4418 // Earth's gravitational parameter, km³/s²
const EARTH_RADIUS_KM = 6371

/** Circular orbital speed at this altitude, km/s. */
export const orbitalSpeed = (altKm: number) => Math.sqrt(MU / (EARTH_RADIUS_KM + altKm))

/** e.g. "ALT 1,200 KM · 7.3 KM/S". */
export const telemetryText = (altKm: number) =>
  `ALT ${(Math.round(altKm / 10) * 10).toLocaleString('en-IN')} KM · ${orbitalSpeed(altKm).toFixed(1)} KM/S`
