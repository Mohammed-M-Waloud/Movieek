import { useParams } from "react-router-dom";

export default function Genres() {
  const { linkName } = useParams();
  return <h1>Welcome In {linkName} Page </h1>;
}
