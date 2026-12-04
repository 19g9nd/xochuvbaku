import type { Metadata } from "next";
import { NotFoundContent } from "./components/NotFoundContent";

export const metadata: Metadata = {
  title: "Страница не найдена | Baku Walks",
  description: "Похоже, эта страница затерялась в старых улочках Баку.",
};

export default function NotFound() {
  return <NotFoundContent />;
}
