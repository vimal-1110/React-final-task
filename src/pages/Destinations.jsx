import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import DestinationCard from "../components/DestinationCard";
import destinations from "../data/destinations";

export default function Destinations() {
  const [searchParams, setSearchParams] =
    useSearchParams();

  const search =
    searchParams.get("search") || "";

  const category =
    searchParams.get("category") || "All";

  const sort =
    searchParams.get("sort") || "default";

  const categories = [
    "All",
    ...new Set(
      destinations.map(
        (destination) => destination.category
      )
    ),
  ];

  const filteredDestinations = useMemo(() => {
    let result = destinations.filter(
      (destination) => {
        const text = `
          ${destination.name}
          ${destination.country}
          ${destination.category}
        `.toLowerCase();

        const matchesSearch = text.includes(
          search.toLowerCase()
        );

        const matchesCategory =
          category === "All" ||
          destination.category === category;

        return (
          matchesSearch &&
          matchesCategory
        );
      }
    );

    if (sort === "low") {
      result = [...result].sort(
        (a, b) => a.price - b.price
      );
    }

    if (sort === "high") {
      result = [...result].sort(
        (a, b) => b.price - a.price
      );
    }

    return result;
  }, [search, category, sort]);

  function updateFilters({
    newSearch = search,
    newCategory = category,
    newSort = sort,
  }) {
    const params = {};

    if (newSearch.trim()) {
      params.search = newSearch.trim();
    }

    if (newCategory !== "All") {
      params.category = newCategory;
    }

    if (newSort !== "default") {
      params.sort = newSort;
    }

    setSearchParams(params);
  }

  function clearFilters() {
    setSearchParams({});
  }

  return (
    <main className="page">
      <div className="page-header">
        <span className="page-eyebrow">
          EXPLORE THE WORLD
        </span>

        <h1>Discover Destinations</h1>

       
      </div>

      <div className="filter-panel">
        <div className="search-filter">
          <span>🔍</span>

          <input
            type="text"
            value={search}
            placeholder="Search destination or country..."
            onChange={(event) =>
              updateFilters({
                newSearch: event.target.value,
              })
            }
          />
        </div>

        <select
          value={category}
          onChange={(event) =>
            updateFilters({
              newCategory: event.target.value,
            })
          }
        >
          {categories.map((item) => (
            <option
              key={item}
              value={item}
            >
              {item}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(event) =>
            updateFilters({
              newSort: event.target.value,
            })
          }
        >
          <option value="default">
            Sort By
          </option>

          <option value="low">
            Price: Low to High
          </option>

          <option value="high">
            Price: High to Low
          </option>
        </select>
      </div>

      <div className="results-info">
        <p>
          Showing{" "}
          <strong>
            {filteredDestinations.length}
          </strong>{" "}
          destination
          {filteredDestinations.length !== 1
            ? "s"
            : ""}
        </p>
      </div>

      {filteredDestinations.length > 0 ? (
        <div className="destination-grid">
          {filteredDestinations.map(
            (destination) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
              />
            )
          )}
        </div>
      ) : (
        <div className="empty">
          <div className="empty-icon">
            
          </div>

          <h3>No destinations found</h3>

          

          <button
            type="button"
            className="btn"
            onClick={clearFilters}
          >
            Clear Filters
          </button>
        </div>
      )}
    </main>
  );
}