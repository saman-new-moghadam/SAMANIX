const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = process.env.NEXT_PUBLIC_API_KEY;

export async function tmdbFetch<T>(
  endpoint: string,
  params?: Record<string, string>,
): Promise<T | null>{
  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.set("api_key", API_KEY!);

  Object.entries(params ?? {}).forEach(([Key, value]) => {
    url.searchParams.set(Key, value);
  });

  try {
    const res = await fetch(url.toString(), {
      cache: "no-store"
    });
    if (!res.ok) {
      throw new Error("Failed to fetch TMDB");
    }
    return res.json();
  } catch {
    return null; 
  }

  
}
