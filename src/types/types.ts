
export type Movie = {
  adult: boolean;
  backdrop_path: string;
  id: number;
  media_type: "movie" | "tv"  ;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string;
  release_date: string;
  softcore: boolean;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
  name: string;
  genres: { id: number; name: string }[];
  runtime: number;
  tagline: string;
  first_air_date: string;
  status: string;
  budget?: number;
  revenue?: number;
  homepage: string;
};

export interface Credits {
  id: number;
  cast: CastMember[];
  crew: CrewMember[];
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
  known_for_department: string;
  order: number;
}

export interface CrewMember {
  id: number;
  name: string;
  job: string;
  department: string;
  profile_path: string | null;
}

export interface Review {
  author: string;
  author_details: {
    username: string;
    rating: number;
    avatar_path: string;
  };
  content: string;
  created_at: string;
  updated_at: string;
  url: string;
}


export type Person = {
  adult: boolean;
  gender: number;
  id: number;
  known_for: Movie[];
  known_for_department: string;
  media_type: "person";
  name: string;
  original_name: string;
  popularity: number;
  profile_path: string | null;
};

export interface Video {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
}

export interface VideosResponse {
  id: number;
  results: Video[];
}