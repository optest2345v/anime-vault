const STORAGE_KEY = 'tracker_data';

const defaultData = {
  anime: {
    animeMovies: [],
    animeSeries: []
  },
  movies: {
    movies: [],
    series: []
  },
  animation: {
    animatedMovies: [],
    animatedSeries: []
  }
};

export const loadData = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : defaultData;
  } catch (error) {
    console.error('Error loading data:', error);
    return defaultData;
  }
};

export const saveData = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving data:', error);
  }
};
