import Storefront from "@/components/Storefront";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const { cat } = await searchParams;
  return <Storefront initialCategory={cat} />;
}
