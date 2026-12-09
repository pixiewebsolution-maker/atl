import { redirect } from "next/navigation";

// Short, shareable link to the offers: the products page showing only products tagged "Offer".
export default function OffersPage() {
  redirect("/products?offers=1");
}
