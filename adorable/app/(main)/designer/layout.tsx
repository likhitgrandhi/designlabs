import { ApiKeyGate } from "@/components/api-key-gate";

export default function DesignerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ApiKeyGate>
      {children}
    </ApiKeyGate>
  );
}
