export interface EventCardProps {
  item?: {
    city?: string;
    country?: string;

    danceStyles?: DanceStyle[];

    description?: string;

    event_date_id?: number;
    event_id?: number;
    event_name?: string;

    event_price_from?: number;
    event_price_to?: number;

    event_profile_img?: string;
    event_profile_pic?: string;
    event_url?: string;

    isFavorite?: number;

    keywords?: string[];

    readable_from_date?: string;
    readable_to_date?: string;
  };
  onFavPress?: () => void;
  index?: number;
}
export interface DanceStyle {
  ds_id?: number;
  ds_name?: string;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string | null;
}
