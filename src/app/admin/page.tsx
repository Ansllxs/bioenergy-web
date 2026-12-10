import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Administración",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return (
    <main>
      <h1>Administración</h1>
    </main>
  );
}
