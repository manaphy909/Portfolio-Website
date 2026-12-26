import Carousel from "./Components/Carousel";
import projects from "./Data/Projects";

export default function Home() {
  return (
    <div>
      <Carousel projectList={projects} />
    </div>
  );
}
