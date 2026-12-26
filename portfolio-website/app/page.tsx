import Carousel from "./Components/Carousel";
import projects from "./Data/Projects";

export default function Home() {
  return <Carousel projectList={projects} />;
}
