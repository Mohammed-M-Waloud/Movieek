import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  // this array create to avoid code repetition and make it more scalable,
  // if we want to add more nav links in the future,
  // we just need to add them in this array and the component will handle the rest.
  const NavLinksArray = [
    {
      navName: "Movies",
      links: [" Now Playing", "Popular", "Top Rated", "Upcoming"],
    },
    {
      navName: "TV Showes",
      links: [" Airing Today", "Popular", "On TV", "Top Rated"],
    },
    { navName: "Genres", links: ["Comedy", "Drama", "Action"] },
    { navName: "Actors" },
  ];

  // to handle the search form submission.
  const submitHandler = (e) => {
    e.preventDefault();
    if (query.trim()) {
      // we use encodeURIComponent to ensure that the query is properly encoded for use in a URL.
      navigate(`/search?q=${encodeURIComponent(query)}`);
      //clear the input field after submission
      setQuery("");
    }
  };

  return (
    <div className="flex border-b-2 border-slate-800 w-full flex-row flex-wrap justify-between gap-1 bg-white p-6 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      <Link to="/" className="font-bold text-2xl">
        Movie<span className="text-red-600">EK</span>
      </Link>

      <nav className="flex gap-5 font-medium">
        {NavLinksArray.map((n) => {
          const name = n.navName;
          const links = n.links || null;
          return <NavLink key={name} name={name} links={links} />;
        })}
      </nav>

      <form onSubmit={submitHandler} className="relative">
        <svg
          className="absolute top-1/2 right-2 size-6 -translate-y-1/2"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
          />
        </svg>

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="search..."
          className="rounded-2xl border-2 border-solid border-red-600 pb-1 pl-3 focus:outline-none dark:bg-slate-800"
        />
      </form>
    </div>
  );
}

// this function to wrigth the navlinks without repete code.
const NavLink = (props) => {
  const navChildren = props.links;
  const navName = props.name;
  // if nav link dos not have a chiled links dont add mor links in list.
  if (!navChildren) {
    return (
      <div className=" group relative">
        <span className="transition-colors group-hover:text-red-600">
          <Link to={`/${navName.toLowerCase().replace(/\s+/g, "")}`}>
            {navName}
          </Link>
        </span>
      </div>
    );
  } else {
    return (
      <div className="group relative">
        <span className=" cursor-pointer transition-colors group-hover:text-red-600">
          {navName}
        </span>
        {navChildren && (
          <ul className="absolute top-full z-50 hidden min-w-30 rounded-sm border-2 border-red-600 p-1 text-slate-900 transition-colors group-hover:block group-hover:bg-white dark:text-slate-100 dark:group-hover:bg-slate-800">
            {navChildren.map((chiled) => {
              return (
                <Link
                  //.replace(/\s+/g, "") to remove the white spaces and aproprar it as link.
                  to={`/${navName.toLowerCase().replace(/\s+/g, "")}/${chiled.toLowerCase().replace(/\s+/g, "")}`}
                  key={chiled}
                  className="block w-full transition-colors hover:text-red-600"
                >
                  {chiled}
                </Link>
              );
            })}
          </ul>
        )}
      </div>
    );
  }
};
