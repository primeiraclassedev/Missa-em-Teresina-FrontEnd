import { cacheLife } from "next/cache";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function CurrentYear() {
  return <span>{await getCurrentYear()}</span>;
}
