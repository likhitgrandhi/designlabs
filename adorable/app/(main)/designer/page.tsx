import { DesignerAssistant } from "@/components/designer/designer-assistant";

export const metadata = {
  title: "Toddle Designer",
  description: "Design with the Toddle Design System using AI",
};

export default function DesignerPage() {
  return (
    <div className="h-full overflow-hidden">
      <DesignerAssistant />
    </div>
  );
}
