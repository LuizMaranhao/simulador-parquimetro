// src/app/layout.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Simulador de Parquímetro | Gestão Eficiente",
  description: "Otimize seu tempo com nosso simulador de parquímetro digital de alta performance.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br">
      <body>{children}</body>
    </html>
  );
}
