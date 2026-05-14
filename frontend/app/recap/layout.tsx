import { Suspense } from "react";

export default function RecapLayout({ children }: { children: React.ReactNode }) {
  return <Suspense>{children}</Suspense>;
}
