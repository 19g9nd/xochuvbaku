import { TourCatalog } from "../components/TourCatalog";

export const metadata = {
  title: "Все прогулки | Baku Walks",
  description: "Выберите пешеходную экскурсию по Баку.",
};

export default function WalksPage() {
  return <TourCatalog />;
}
