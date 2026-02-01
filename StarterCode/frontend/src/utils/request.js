const BASE_URL = 'http://localhost:8080'
export async function request(api, options = {}) {
  console.log('Base URL:', `${BASE_URL}${api}`);
  //implement the request function here
  try {
    const res = await fetch(`${BASE_URL}${api}`, options);
    const r = await res.json();
    if (r.type !== 'success') throw new Error(r.message || 'Request failed');
    return r.res;
  } catch (error) {
    console.error('Request error:', error);
    throw error;
  }

}