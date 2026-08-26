import { useEffect, useState } from "react";
import {
  BookOpen,
  FileText,
  Video,
  Code,
  ExternalLink,
  Search,
  Download,
} from "lucide-react";
import { Helmet } from "react-helmet-async";
import api from "../api/axios";

function Resources() {
  const [resources, setResources] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  // ==========================================
  // SEO
  // ==========================================

  const pageTitle =
    "Learning Resources | Programming, Career & Interview Preparation | Mentorazone";

  const pageDescription =
    "Explore Mentorazone learning resources for programming, web development, databases, tools, interviews and career preparation. Learn practical skills and grow your career.";

  const pageUrl = "https://mentorazone.com/resources";

  // ==========================================
  // LOAD RESOURCES
  // ==========================================

  useEffect(() => {
    const loadResources = async () => {
      try {
        setLoading(true);

        const response = await api.get("resources/");

        console.log("Resources:", response.data);

        setResources(response.data);
      } catch (error) {
        console.error(
          "Resources loading error:",
          error.response?.data || error
        );
      } finally {
        setLoading(false);
      }
    };

    loadResources();
  }, []);

  // ==========================================
  // CATEGORIES
  // ==========================================

  const categories = [
    "All",
    "Programming",
    "Web Development",
    "Database",
    "Tools",
    "Interview",
    "Career",
    "Other",
  ];

  // ==========================================
  // ICON
  // ==========================================

  const getIcon = (type) => {
    switch (type) {
      case "Video":
        return <Video size={28} />;

      case "Documentation":
        return <BookOpen size={28} />;

      case "PDF":
        return <FileText size={28} />;

      case "Programming":
        return <Code size={28} />;

      case "Notes":
        return <FileText size={28} />;

      default:
        return <BookOpen size={28} />;
    }
  };

  // ==========================================
  // GET LINK URL
  // ==========================================

  const getLinkUrl = (resource) => {
    if (!resource.link) {
      return null;
    }

    return resource.link;
  };

  // ==========================================
  // GET FILE URL
  // ==========================================

  const getFileUrl = (resource) => {
    if (!resource.file) {
      return null;
    }

    if (resource.file.startsWith("http")) {
      return resource.file;
    }

    /*
      Production backend URL.
      This prevents deployed website from trying
      to open 127.0.0.1.
    */

    const apiBase =
      import.meta.env.VITE_API_URL ||
      "https://mentora-backend-rl2k.onrender.com";

    const cleanBase = apiBase.replace(/\/+$/, "");

    return `${cleanBase}${resource.file}`;
  };

  // ==========================================
  // FILTER
  // ==========================================

  const filteredResources = resources.filter((resource) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      resource.title?.toLowerCase().includes(searchText) ||
      resource.description?.toLowerCase().includes(searchText) ||
      resource.category?.toLowerCase().includes(searchText);

    const matchesCategory =
      category === "All" ||
      resource.category === category;

    return matchesSearch && matchesCategory;
  });

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <>
        <Helmet>
          <title>{pageTitle}</title>

          <meta
            name="description"
            content={pageDescription}
          />

          <meta
            name="robots"
            content="index, follow"
          />

          <link
            rel="canonical"
            href={pageUrl}
          />
        </Helmet>

        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
          <div className="bg-white rounded-2xl shadow p-10 text-center">

            <div className="animate-spin w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full mx-auto" />

            <h2 className="text-xl font-bold mt-5">
              Loading Resources...
            </h2>

            <p className="text-gray-500 mt-2">
              Please wait.
            </p>

          </div>
        </div>
      </>
    );
  }

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <>
      {/* ======================================
          SEO
      ====================================== */}

      <Helmet>
        <title>{pageTitle}</title>

        <meta
          name="description"
          content={pageDescription}
        />

        <meta
          name="robots"
          content="index, follow"
        />

        <link
          rel="canonical"
          href={pageUrl}
        />

        {/* OPEN GRAPH */}

        <meta
          property="og:title"
          content="Learning Resources | Mentorazone"
        />

        <meta
          property="og:description"
          content={pageDescription}
        />

        <meta
          property="og:url"
          content={pageUrl}
        />

        <meta
          property="og:type"
          content="website"
        />

        <meta
          property="og:site_name"
          content="Mentorazone"
        />

        {/* TWITTER */}

        <meta
          name="twitter:card"
          content="summary_large_image"
        />

        <meta
          name="twitter:title"
          content="Learning Resources | Mentorazone"
        />

        <meta
          name="twitter:description"
          content={pageDescription}
        />
      </Helmet>

      <main className="min-h-screen bg-gray-100">

        {/* ======================================
            HEADER
        ====================================== */}

        <header className="bg-blue-700 text-white px-6 py-10">

          <div className="max-w-7xl mx-auto">

            <div className="flex items-center gap-4">

              <div className="bg-white/20 p-3 rounded-xl">
                <BookOpen size={35} />
              </div>

              <div>

                <h1 className="text-3xl md:text-4xl font-bold">
                  Learning Resources
                </h1>

                <p className="text-blue-100 mt-2">
                  Useful resources to improve your skills,
                  prepare for interviews and grow your career.
                </p>

              </div>

            </div>

          </div>

        </header>

        {/* ======================================
            MAIN
        ====================================== */}

        <div className="max-w-7xl mx-auto px-6 py-8">

          {/* SEARCH + CATEGORY */}

          <section
            aria-label="Search and filter learning resources"
            className="bg-white rounded-2xl shadow p-5 mb-8"
          >

            <div className="flex flex-col md:flex-row gap-4">

              {/* SEARCH */}

              <div className="relative flex-1">

                <Search
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="search"
                  placeholder="Search resources..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  aria-label="Search resources"
                  className="
                    w-full
                    border
                    rounded-xl
                    py-3
                    pl-12
                    pr-4
                    outline-none
                    focus:ring-2
                    focus:ring-blue-500
                  "
                />

              </div>

              {/* CATEGORY */}

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label="Filter resources by category"
                className="
                  border
                  rounded-xl
                  px-4
                  py-3
                  md:w-64
                  outline-none
                  focus:ring-2
                  focus:ring-blue-500
                "
              >

                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}

              </select>

            </div>

          </section>

          {/* ======================================
              RESOURCE LIST HEADING
          ====================================== */}

          <section>

            <div className="flex justify-between items-center mb-5">

              <div>

                <h2 className="text-2xl font-bold text-gray-800">
                  Explore Learning Resources
                </h2>

                <p className="text-gray-500 mt-1">
                  {filteredResources.length} resources available
                </p>

              </div>

            </div>

            {/* ======================================
                NO RESOURCES
            ====================================== */}

            {filteredResources.length === 0 ? (

              <div className="bg-white rounded-2xl shadow p-12 text-center">

                <div className="text-5xl mb-4">
                  📚
                </div>

                <h2 className="text-xl font-bold">
                  No Resources Found
                </h2>

                <p className="text-gray-500 mt-2">
                  Try searching with another keyword or category.
                </p>

              </div>

            ) : (

              /* ====================================
                 RESOURCE GRID
              ==================================== */

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {filteredResources.map((resource) => {

                  const linkUrl = getLinkUrl(resource);
                  const fileUrl = getFileUrl(resource);

                  return (

                    <article
                      key={resource.id}
                      className="
                        bg-white
                        rounded-2xl
                        shadow-md
                        hover:shadow-xl
                        transition
                        duration-300
                        p-6
                        flex
                        flex-col
                      "
                    >

                      {/* ICON + TYPE */}

                      <div className="flex justify-between items-start">

                        <div
                          className="
                            bg-blue-100
                            text-blue-600
                            p-3
                            rounded-xl
                            w-fit
                          "
                        >
                          {getIcon(resource.resource_type)}
                        </div>

                        <span
                          className="
                            bg-gray-100
                            text-gray-600
                            text-xs
                            font-semibold
                            px-3
                            py-1
                            rounded-full
                          "
                        >
                          {resource.resource_type}
                        </span>

                      </div>

                      {/* TITLE */}

                      <h3
                        className="
                          text-xl
                          font-bold
                          text-gray-800
                          mt-5
                        "
                      >
                        {resource.title}
                      </h3>

                      {/* DESCRIPTION */}

                      <p
                        className="
                          text-gray-500
                          mt-3
                          leading-relaxed
                          flex-1
                        "
                      >
                        {resource.description ||
                          "Learning resource for Mentorazone students."}
                      </p>

                      {/* CATEGORY */}

                      <div className="mt-5">

                        <span
                          className="
                            text-sm
                            text-blue-600
                            font-semibold
                          "
                        >
                          {resource.category}
                        </span>

                      </div>

                      {/* LINK BUTTON */}

                      {linkUrl && (

                        <a
                          href={linkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="
                            mt-5
                            bg-blue-600
                            hover:bg-blue-700
                            text-white
                            py-3
                            rounded-xl
                            flex
                            items-center
                            justify-center
                            gap-2
                            font-semibold
                            transition
                          "
                        >
                          Open Resource

                          <ExternalLink size={18} />

                        </a>

                      )}

                      {/* FILE BUTTONS */}

                      {fileUrl && (

                        <div
                          className={
                            linkUrl
                              ? "grid grid-cols-2 gap-3 mt-3"
                              : "grid grid-cols-2 gap-3 mt-5"
                          }
                        >

                          {/* OPEN FILE */}

                          <a
                            href={fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                              bg-indigo-600
                              hover:bg-indigo-700
                              text-white
                              py-3
                              rounded-xl
                              flex
                              items-center
                              justify-center
                              gap-2
                              font-semibold
                              transition
                            "
                          >

                            Open File

                            <ExternalLink size={18} />

                          </a>

                          {/* DOWNLOAD */}

                          <a
                            href={fileUrl}
                            download
                            className="
                              bg-green-600
                              hover:bg-green-700
                              text-white
                              py-3
                              rounded-xl
                              flex
                              items-center
                              justify-center
                              gap-2
                              font-semibold
                              transition
                            "
                          >

                            Download

                            <Download size={18} />

                          </a>

                        </div>

                      )}

                      {/* NOTHING AVAILABLE */}

                      {!linkUrl && !fileUrl && (

                        <button
                          disabled
                          className="
                            mt-5
                            bg-gray-300
                            text-gray-500
                            py-3
                            rounded-xl
                            font-semibold
                          "
                        >
                          Resource Unavailable
                        </button>

                      )}

                    </article>

                  );
                })}

              </div>

            )}

          </section>

          {/* ======================================
              CAREER SECTION
          ====================================== */}

          <section
            className="
              mt-10
              bg-gradient-to-r
              from-blue-600
              to-indigo-600
              rounded-2xl
              p-8
              text-white
            "
          >

            <div
              className="
                flex
                flex-col
                md:flex-row
                items-center
                justify-between
                gap-6
              "
            >

              <div>

                <h2
                  className="
                    text-2xl
                    md:text-3xl
                    font-bold
                  "
                >
                  🚀 Keep Learning, Keep Growing
                </h2>

                <p className="text-blue-100 mt-2">
                  Use these resources regularly and discuss
                  your doubts with your mentor.
                </p>

              </div>

              <div
                className="
                  bg-white/20
                  rounded-xl
                  p-4
                "
              >
                <BookOpen size={40} />
              </div>

            </div>

          </section>

        </div>

      </main>
    </>
  );
}

export default Resources;