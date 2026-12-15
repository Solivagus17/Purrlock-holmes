import { series1 } from './series1_littleDetectives.js';
import { series2 } from './series2_wobblyWizardFiles.js';
import { series3 } from './series3_midnightMuseum.js';

export const ALL_SERIES = [series1, series2, series3];

export function getSeriesById(seriesId) {
  return ALL_SERIES.find((s) => s.id === seriesId) || series1;
}

export function getEpisodeById(seriesId, episodeId) {
  const series = getSeriesById(seriesId);
  return series.episodes.find((ep) => ep.id === episodeId) || series.episodes[0];
}

export function getNextEpisode(seriesId, currentEpisodeId) {
  const series = getSeriesById(seriesId);
  const idx = series.episodes.findIndex((ep) => ep.id === currentEpisodeId);
  if (idx >= 0 && idx < series.episodes.length - 1) {
    return series.episodes[idx + 1];
  }
  return null;
}
