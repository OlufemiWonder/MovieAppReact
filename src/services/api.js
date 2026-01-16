const BASE_URL = "https://imdb.iamidiotareyoutoo.com";

export const getPopularMovies = async () => {

  const response = await fetch(`${BASE_URL}/search?q=Avengers`);
  const data = await response.json();
  // Map the specific fields from this API to match our app's structure
  return data.description.map(movie => ({
    id: movie["#IMDB_ID"],
    title: movie["#TITLE"],
    poster_path: movie["#IMG_POSTER"],
    release_date: String(movie["#YEAR"])
  }));
};

export const searchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}/search?q=${encodeURIComponent(query)}`
  );
  const data = await response.json();
  return data.description.map(movie => ({
    id: movie["#IMDB_ID"],
    title: movie["#TITLE"],
    poster_path: movie["#IMG_POSTER"],
    release_date: String(movie["#YEAR"])
  }));
};
