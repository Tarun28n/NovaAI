import UsageCards from "../../components/UsageCards";
import PromptBox from "../../components/PromptBox";
import PreviewPanel from "../../components/PreviewPanel";
import ModelSelector from "../../components/ModelSelector";
import RecentProjects from "../../components/RecentProjects";

export default function DashboardPage() {
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-5xl font-black">
          Welcome to NovaAI 🚀
        </h1>

        <p className="mt-3 max-w-3xl text-lg text-gray-400">
          Generate stunning AI images, cinematic AI videos and manage all
          your projects from one powerful dashboard.
        </p>
      </div>

      <UsageCards />

      <div className="grid gap-8 xl:grid-cols-2">
        <PromptBox />
        <PreviewPanel />
      </div>

      <div className="grid gap-8 xl:grid-cols-2">
        <ModelSelector />
        <RecentProjects />
      </div>
    </div>
  );
}