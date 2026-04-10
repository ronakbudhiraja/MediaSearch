import axios from 'axios';
// import { setQuery } from '../redux/features/searchSlice';
const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY;
const PEXELS_KEY = import.meta.env.VITE_PEXELS_KEY;
const KLIPY_KEY = import.meta.env.VITE_KLIPY_KEY;

export async function fetchPhotos(query, page = 1, per_page = 20) {
  const res = await axios.get('https://api.unsplash.com/search/photos', {
    params: { query, page, per_page },
    headers: { Authorization: `Client-ID ${UNSPLASH_KEY}` },
  });
  // console.log(res);
  return res.data;
}

export async function fetchVideos(query, page = 1, per_page = 15) {
  const res = await axios.get('https://api.pexels.com/v1/videos/search', {
    params: { query, page, per_page },
    headers: { Authorization: PEXELS_KEY },
  });
  // console.log(res);
  return res.data;
}
export async function fetchGIF(query, limit = 20) {
  const res = await axios.get(`https://api.klipy.com/api/v1/${KLIPY_KEY}/gifs/search`, {
    params: { q: query, key: KLIPY_KEY, limit },
    // headers: { Authorization: KLIPY_KEY },/
  });
  // console.log(res);
  return res.data;
}

//
//
//  https://api.klipy.com/api/v1/P6UR6Ab5ys215RbdZEDZRwzcmjQF6C5lUkzWshH4s3hZhWY1XkZB04lf7ir4WIXU/gifs/search?page=1&per_page=15&q=cat

// curl --location --globoff 'https://api.klipy.com/api/v1/{app_key}/gifs/search?page={page}&per_page={per_page}&q={q}&customer_id={customer_id}&locale={country_code}&content_filter={content_filter}' \
// --header 'Content-Type: application/json'
