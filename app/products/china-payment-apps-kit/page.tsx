import { KitDetail, kitMetadata } from "@/components/TravelKit";
import { paymentKit } from "@/data/products";

export const metadata = kitMetadata(paymentKit);

export default function ProductPage() {
  return <KitDetail kit={paymentKit} />;
}
