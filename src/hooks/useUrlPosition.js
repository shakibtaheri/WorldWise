import { useSearchParams } from "react-router-dom";

export function useUrlPosition() {
  // this is custom hook comes from react router
  const [searchParams] = useSearchParams();
  const lat = searchParams.get("lat");
  const lng = searchParams.get("lng");
  return [lat, lng];
}
