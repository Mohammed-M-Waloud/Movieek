import MainLayout from "../components/MainLayout";
import Home from "../pages/Home";
import Actors from "../pages/Actors";
import Movies from "../pages/Movies";
import TVShowes from "../pages/TVShowes";
import MediaDetails from "../pages/MediaDetails";
import ActorDetails from "../pages/ActorDetails";
import Search from "../pages/Search";
import Genres from "../pages/genres";
const routes = [
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "Home/",
        element: <Home />,
      },
      {
        path: "Actors/",
        element: <Actors />,
      },
      {
        path: "Movies/:linkName",
        element: <Movies />,
      },
      {
        path: "TVShowes/:linkName",
        element: <TVShowes />,
      },
      {
        path: "MediaDetails/:mediaType/:mediaId",
        element: <MediaDetails />,
      },
      {
        path: "ActorDetails/:actorId",
        element: <ActorDetails />,
      },
      {
        path: "Search/",
        element: <Search />,
      },
      { path: "Genres/:linkName", element: <Genres /> },
    ],
  },
];

export default routes;
