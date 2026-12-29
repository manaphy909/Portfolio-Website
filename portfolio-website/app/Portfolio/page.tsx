import Card from "../Components/Card";
import { ProjectData } from "../Data/ProjectData";

export default function Page() {
  return (
    <div className="flex flex-col w-full items-center justify-center space-y-6 p-8 relative overflow-hidden">
      {ProjectData.map((project) => {
        return (
          <div key={project.title}>
            <Card project={project} />
          </div>
        );
      })}
    </div>
  );
}
