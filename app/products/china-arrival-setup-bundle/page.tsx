import { KitDetail, kitMetadata } from "@/components/TravelKit";
import { arrivalBundle } from "@/data/products";

export const metadata = kitMetadata(arrivalBundle);

export default function ProductPage() {
  return <KitDetail kit={arrivalBundle} />;
}
