import "../styles/products.css";
import Card from "../components/Card";
import { useEffect, useState } from "react";
import { FiSearch, FiFilter } from "react-icons/fi";
import useDebounce from "../../hooks/useDebounce";
import Axios from "../Axios";
import Pagination from "./Pagination";
import TriangleLoader from "../components/TriangleLoader";

const Product = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [products, setProducts] = useState([]);
  const debouncedValue = useDebounce(searchTerm, 800);
  const [loading, setLoading] = useState(true);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const [filters, setFilters] = useState({
    sortBy: "createdAt_desc", // "Latest First"
    brand: [],
    category: "",
  });

  const [options, setOptions] = useState({
    categories: [],
    brands: [],
  });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await Axios.get("/product/filter", {
          params: {
            sortBy: { value: filters.sortBy },
            category: filters.category,
            brand: filters.brand,
            search: debouncedValue,
            page: currentPage,
            limit: 12,
            size: [],
            color: [],
            price: { minPrice: 0, maxPrice: Infinity },
          },
        });

        setProducts(response.data.products);
        setTotalPages(Math.ceil(response.data.count / 12));

        // Extract unique categories and brands from backend options if not set
        setOptions({
          categories: response.data.categoryOptions || [],
          brands: response.data.brandOptions || [],
        });

      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [debouncedValue, currentPage, filters.sortBy, filters.category, filters.brand]);

  // Handle Category Selection
  const handleCategorySelect = (cat) => {
    setFilters(prev => ({
      ...prev,
      category: prev.category === cat ? "" : cat // Toggle category
    }));
    setCurrentPage(1);
  };

  // Handle Brand Selection
  const handleBrandToggle = (brnd) => {
    setFilters(prev => {
      const isSelected = prev.brand.some(b => b.value === brnd);
      let newBrands = [];
      if (isSelected) {
        newBrands = prev.brand.filter(b => b.value !== brnd);
      } else {
        newBrands = [...prev.brand, { value: brnd, label: brnd }];
      }
      return { ...prev, brand: newBrands };
    });
    setCurrentPage(1);
  };

  const handleSortChange = (e) => {
    setFilters(prev => ({ ...prev, sortBy: e.target.value }));
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setFilters({ sortBy: "createdAt_desc", brand: [], category: "" });
    setSearchTerm("");
    setCurrentPage(1);
  };

  const canPreviousPage = currentPage > 1;
  const canNextPage = currentPage < totalPages;

  return (
    <div className="catalog-page">
      {/* Header Banner */}
      <div className="catalog-header">
        <div className="catalog-header-content">
          <h1>Industrial Product Catalog</h1>
          <p>Browse our extensive inventory of professional-grade hygiene and maintenance solutions.</p>
        </div>
      </div>

      <div className="catalog-main">
        {/* Mobile Filter Toggle */}
        <button
          className="mobile-filter-toggle"
          onClick={() => setShowMobileFilters(!showMobileFilters)}
        >
          <FiFilter /> Filters & Categories
        </button>

        {/* Sidebar Filters */}
        <aside className={`catalog-sidebar ${showMobileFilters ? "show" : ""}`}>
          <div className="sidebar-header">
            <h3>Filters</h3>
            <button onClick={clearFilters} className="clear-filters">Clear All</button>
          </div>

          <div className="filter-group">
            <h4 className="filter-title">Business Segments</h4>
            <ul className="category-list">
              <li
                className={`category-item ${filters.category === "" ? "active" : ""}`}
                onClick={() => handleCategorySelect("")}
              >
                All Departments
              </li>
              {options.categories.map((cat, idx) => (
                <li
                  key={idx}
                  className={`category-item ${filters.category === cat ? "active" : ""}`}
                  onClick={() => handleCategorySelect(cat)}
                >
                  {cat}
                </li>
              ))}
            </ul>
          </div>

          <div className="filter-group">
            <h4 className="filter-title">Brands</h4>
            <div className="brand-list">
              {options.brands.map((brand, idx) => (
                <label key={idx} className="brand-checkbox">
                  <input
                    type="checkbox"
                    checked={filters.brand.some(b => b.value === brand)}
                    onChange={() => handleBrandToggle(brand)}
                  />
                  <span>{brand}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <div className="catalog-content">

          {/* Top Controls: Search & Sort */}
          <div className="catalog-controls">
            <div className="catalog-search">
              <FiSearch className="search-icon" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search by product, chemical, or SKU..."
              />
            </div>

            <div className="catalog-sort">
              <label>Sort by:</label>
              <select value={filters.sortBy} onChange={handleSortChange}>
                <option value="createdAt_desc">Latest Additions</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          <div className="catalog-grid-wrapper">
            {loading ? (
              <TriangleLoader height="300px" />
            ) : products.length > 0 ? (
              <>
                <div className="catalog-product-grid">
                  {products.map((item) => (
                    <Card key={item._id} {...item} />
                  ))}
                </div>

                {totalPages > 1 && (
                  <div className="catalog-pagination">
                    <Pagination
                      totalPageCount={totalPages}
                      canPreviousPage={canPreviousPage}
                      previousPage={() => setCurrentPage(currentPage - 1)}
                      canNextPage={canNextPage}
                      nextPage={() => setCurrentPage(currentPage + 1)}
                      gotoPage={(page) => setCurrentPage(page)}
                      pageIndex={currentPage - 1}
                    />
                  </div>
                )}
              </>
            ) : (
              <div className="catalog-empty">
                <h3>No products found</h3>
                <p>We couldn't find any industrial solutions matching your current filters.</p>
                <button onClick={clearFilters} className="clear-filters-btn">Reset Filters</button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Product;
