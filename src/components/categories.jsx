import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowBigRight,
  ShoppingCart,
  X,
  Minus,
  Plus,
  Heart,
} from 'lucide-react';
import { useShopping } from '../context/useshopping';
import { getProducts } from '../services/api';

const Categories = () => {
  const [searchParams] = useSearchParams();

  // Products fetched from the backend.
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  // Tracks which categories the customer has expanded.
  const [expandedCategories, setExpandedCategories] = useState({});
  // Product currently being previewed.
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Selected clothing size.
  const [selectedSize, setSelectedSize] = useState('');

  // Product quantity.
  const [quantity, setQuantity] = useState(1);

  // Shared shopping information.
  const { addToCart, cartCount, toggleWishlist, isInWishlist } = useShopping();

  // Fetch products from the backend.
  useEffect(() => {
    let isMounted = true;

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError('');

        const backendProducts = await getProducts();

        const formattedProducts = backendProducts.map((product) => ({
          ...product,
          title: product.name,
          item: product.category_name,
          img: product.image_url,
          price: Number(product.price),
        }));

        if (isMounted) {
          setProducts(formattedProducts);
        }
      } catch (err) {
        console.error('Error fetching products:', err);

        if (isMounted) {
          setError('Unable to load products. Please try again later.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  // Search products.
  const searchTerm = searchParams.get('search')?.trim().toLowerCase() || '';

  const normalize = (value = '') =>
    value.toLowerCase().replace(/[^a-z0-9]/g, '');

  const searchText = normalize(searchTerm);

  const searchAliases = {
    bumshort: 'bum short',
    twopieces: 'two pieces',
  };

  const finalSearchText = searchAliases[searchText] || searchText;

  const filteredProducts = products.filter((product) => {
    return (
      normalize(product.item).includes(finalSearchText) ||
      normalize(product.title).includes(finalSearchText) ||
      normalize(product.description).includes(finalSearchText)
    );
  });
  // Get all available product categories.
  const categories = [
    ...new Set(products.map((product) => product.item).filter(Boolean)),
  ];

  // Expand or collapse a category.
  const toggleCategory = (category) => {
    setExpandedCategories((previous) => ({
      ...previous,
      [category]: !previous[category],
    }));
  };

  // Open product preview.
  const handlePreview = (product) => {
    setSelectedProduct(product);
    setSelectedSize('');
    setQuantity(1);
  };

  // Close product preview.
  const closePreview = () => {
    setSelectedProduct(null);
    setSelectedSize('');
    setQuantity(1);
  };

  // Increase quantity.
  const increaseQuantity = () => {
    setQuantity((previousQuantity) => previousQuantity + 1);
  };

  // Decrease quantity.
  const decreaseQuantity = () => {
    setQuantity((previousQuantity) =>
      previousQuantity > 1 ? previousQuantity - 1 : 1
    );
  };

  // Add product to shared cart.
  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size before adding this item to your cart.');
      return;
    }

    addToCart(selectedProduct, selectedSize, quantity);

    alert(`${selectedProduct.title} has been added to your cart.`);

    closePreview();
  };

  return (
    <div className="w-full border-b border-[#eadde1] bg-violet-50">
      <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8 lg:px-12">
        {/* SECTION HEADER */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold md:text-2xl">
            Shop By Category
          </h2>
        </div>

        {/* PRODUCTS */}
        <div className="mx-auto py-6">
          {/* LOADING MESSAGE */}
          {loading && (
            <p className="py-10 text-center text-gray-600">
              Loading products...
            </p>
          )}

          {/* ERROR MESSAGE */}
          {error && <p className="py-10 text-center text-red-600">{error}</p>}

          {/* PRODUCT GRID */}
          {!loading && !error && (
            <>
              {/* WHEN CUSTOMER SEARCHES, SHOW ALL MATCHING PRODUCTS */}
              {searchTerm ? (
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4 xl:grid-cols-5">
                  {filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      className="overflow-hidden rounded-xl bg-white p-2 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg md:p-2"
                    >
                      <div className="relative overflow-hidden rounded-lg">
                        {product.img ? (
                          <img
                            src={product.img}
                            alt={product.title}
                            className="h-40 w-full object-contain transition duration-500 hover:scale-105 md:h-52"
                          />
                        ) : (
                          <div className="flex h-40 w-full items-center justify-center bg-gray-100 text-sm text-gray-500 md:h-52">
                            Image coming soon
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => toggleWishlist(product)}
                          aria-label={
                            isInWishlist(product.id)
                              ? 'Remove from wishlist'
                              : 'Add to wishlist'
                          }
                          className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110"
                        >
                          <Heart
                            size={20}
                            className={
                              isInWishlist(product.id)
                                ? 'fill-pink-500 text-pink-500'
                                : 'text-gray-600'
                            }
                          />
                        </button>
                      </div>

                      <div className="mt-3">
                        <h2 className="text-sm font-medium md:text-base">
                          {product.title}
                        </h2>

                        <p className="mt-1 text-gray-700">
                          ₦{product.price.toLocaleString()}
                        </p>

                        <button
                          type="button"
                          onClick={() => handlePreview(product)}
                          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-pink-200 bg-violet-50 px-3 py-2 text-sm font-medium text-pink-400 shadow-[inset_2px_2px_5px_#d9c5cc,inset_-2px_-2px_5px_#ffffff] transition-all duration-300 hover:-translate-y-0.5 hover:bg-pink-50 hover:text-pink-500 hover:shadow-md active:translate-y-0"
                        >
                          <ShoppingCart size={18} />
                          Preview
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* WHEN THERE IS NO SEARCH, DISPLAY CATEGORY SECTIONS */
                <div className="space-y-12">
                  {categories.map((category) => {
                    const categoryProducts = filteredProducts.filter(
                      (product) => product.item === category
                    );

                    const showAll = expandedCategories[category];

                    const visibleProducts = showAll
                      ? categoryProducts
                      : categoryProducts.slice(0, 4);

                    return (
                      <section key={category}>
                        <div className="mb-5 flex items-center justify-between">
                          <h3 className="text-lg font-semibold md:text-xl">
                            {category}
                          </h3>

                          {categoryProducts.length > 4 && (
                            <button
                              type="button"
                              onClick={() => toggleCategory(category)}
                              className="inline-flex items-center gap-2 rounded-lg border border-pink-200 bg-violet-50 px-4 py-2 text-xs font-semibold tracking-wide text-pink-500 shadow-[inset_2px_2px_5px_#d9c5cc,inset_-2px_-2px_5px_#ffffff] transition-all duration-300 hover:-translate-y-0.5 hover:bg-pink-50 hover:text-pink-600 hover:shadow-md active:translate-y-0"
                            >
                              {showAll ? 'Show Less' : 'View All'}
                              <ArrowBigRight size={18} />
                            </button>
                          )}
                        </div>

                        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4 xl:grid-cols-5">
                          {visibleProducts.map((product) => (
                            <div
                              key={product.id}
                              className="overflow-hidden rounded-xl bg-white p-2 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg md:p-2"
                            >
                              <div className="relative overflow-hidden rounded-lg">
                                {product.img ? (
                                  <img
                                    src={product.img}
                                    alt={product.title}
                                    className="h-40 w-full object-contain transition duration-500 hover:scale-105 md:h-52"
                                  />
                                ) : (
                                  <div className="flex h-48 w-full items-center justify-center bg-gray-100 text-sm text-gray-500 md:h-64">
                                    Image coming soon
                                  </div>
                                )}

                                <button
                                  type="button"
                                  onClick={() => toggleWishlist(product)}
                                  aria-label={
                                    isInWishlist(product.id)
                                      ? 'Remove from wishlist'
                                      : 'Add to wishlist'
                                  }
                                  className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110"
                                >
                                  <Heart
                                    size={20}
                                    className={
                                      isInWishlist(product.id)
                                        ? 'fill-pink-500 text-pink-500'
                                        : 'text-gray-600'
                                    }
                                  />
                                </button>
                              </div>

                              <div className="mt-3">
                                <h2 className="text-sm font-medium md:text-base">
                                  {product.title}
                                </h2>

                                <p className="mt-1 text-gray-700">
                                  ₦{product.price.toLocaleString()}
                                </p>

                                <button
                                  type="button"
                                  onClick={() => handlePreview(product)}
                                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border border-pink-200 bg-violet-50 p-2 text-pink-400 shadow-[inset_2px_2px_5px_#d9c5cc,inset_-2px_-2px_5px_#ffffff] transition-all duration-300 hover:-translate-y-1"
                                >
                                  <ShoppingCart size={18} />
                                  Preview
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {/* NO SEARCH RESULTS MESSAGE */}
          {!loading && !error && filteredProducts.length === 0 && (
            <p className="py-10 text-center text-gray-600">
              No products found for "{searchTerm}". Please try another search.
            </p>
          )}
        </div>
      </div>

      {/* PRODUCT PREVIEW MODAL */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={closePreview}
        >
          {/* MODAL */}
          <div
            className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-pink-100 bg-violet-50 shadow-[0_20px_60px_rgba(80,30,60,0.2)]"
            onClick={(event) => event.stopPropagation()}
          >
            {/* CLOSE BUTTON */}
            <button
              type="button"
              onClick={closePreview}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:bg-gray-100"
            >
              <X size={22} />
            </button>

            <div className="grid md:grid-cols-2">
              {/* PRODUCT IMAGE */}
              <div className="flex min-h-72 items-center justify-center bg-violet-50 p-5 sm:min-h-80 md:min-h-120 md:p-8">
                {selectedProduct.img ? (
                  <img
                    src={selectedProduct.img}
                    alt={selectedProduct.title}
                    className="max-h-105 w-full object-contain transition-transform duration-500 hover:scale-[1.03]"
                  />
                ) : (
                  <p className="text-gray-500">Image coming soon</p>
                )}
              </div>

              {/* PRODUCT DETAILS */}
              <div className="flex flex-col justify-center p-5 sm:p-6 md:p-8">
                <p className="text-sm uppercase tracking-widest text-gray-500">
                  {selectedProduct.item}
                </p>

                <h2 className="text-xl font-semibold tracking-tight text-gray-800 sm:text-2xl md:text-3xl">
                  {selectedProduct.title}
                </h2>

                <p className="mt-3 text-xl font-bold tracking-wide text-pink-400 sm:text-2xl">
                  ₦{selectedProduct.price.toLocaleString()}
                </p>

                <div className="my-6 h-px bg-gray-200" />

                {/* DESCRIPTION */}
                <div>
                  <h3 className="font-semibold">Product Details</h3>

                  <p className="mt-2 leading-7 text-gray-600">
                    {selectedProduct.description}
                  </p>
                </div>

                {/* SIZE */}
                <div className="mt-6">
                  <h3 className="mb-3 font-semibold">Select Size</h3>

                  <div className="flex flex-wrap gap-2">
                    {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`rounded-xl border border-pink-200 bg-violet-50 px-4 py-2 text-sm  text-pink-500 shadow-[inset_2px_2px_5px_#d9c5cc,inset_-2px_-2px_5px_#ffffff] transition-all duration-300 hover:bg-pink-50 hover:text-pink-600 font-medium  ${
                          selectedSize === size
                            ? 'border-gray-900 bg-gray-900 text-white'
                            : 'border-gray-300 hover:border-gray-900'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* QUANTITY */}
                <div className="mt-6">
                  <h3 className="mb-3 font-semibold">Quantity</h3>

                  <div className="flex w-fit items-center overflow-hidden rounded-lg border border-gray-300">
                    <button
                      type="button"
                      onClick={decreaseQuantity}
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-pink-200 bg-violet-50 text-pink-500 shadow-[inset_2px_2px_5px_#d9c5cc,inset_-2px_-2px_5px_#ffffff] transition-all duration-300 hover:bg-pink-50 hover:text-pink-600 active:scale-95"
                    >
                      <Minus size={16} />
                    </button>

                    <span className="flex h-10 w-12 items-center justify-center border-x border-gray-300 font-medium">
                      {quantity}
                    </span>

                    <button
                      type="button"
                      onClick={increaseQuantity}
                      className="flex h-10 w-10 items-center justify-center hover:bg-gray-100"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                {/* ADD TO CART */}
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-pink-200 bg-violet-50 px-5 py-3 text-sm font-semibold text-pink-500 shadow-[inset_2px_2px_5px_#d9c5cc,inset_-2px_-2px_5px_#ffffff] transition-all duration-300 hover:-translate-y-0.5 hover:bg-pink-50 hover:text-pink-600 hover:shadow-md active:translate-y-0"
                >
                  <ShoppingCart size={20} />
                  Add to Cart
                </button>

                {/* CART COUNT */}
                {cartCount > 0 && (
                  <p className="mt-3 text-center text-sm text-gray-500">
                    {cartCount} item
                    {cartCount > 1 ? 's' : ''} in your cart
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Categories;
