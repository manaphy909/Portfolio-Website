import { Card } from "../../../Components/Card";
import { ProjectData } from "../../../Data/ProjectData";

export default function page() {
  const currProject = ProjectData.find(
    (project) => project.title === "Grand Groove Gala",
  );
  if (!currProject) return <div>Project Not Found</div>;

  return (
    <div className="flex justify-center items-center min-h-screen">
      <Card project={currProject} />
    </div>
  );
}
