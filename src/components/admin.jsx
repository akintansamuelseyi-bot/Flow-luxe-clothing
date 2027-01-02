import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Mail,
  Settings,
  LogOut,
  Plus,
  ArrowUpRight,
} from 'lucide-react';
import EditProductForm from '../components/editproductform';
import useAuth from '../context/useAuth';
import AdminProductForm from '../components/adminproductform';
import { toast } from 'sonner';
import { API_URL } from '../services/api';

// Payment status colours
const getPaymentStatusClasses = (status) => {
  const styles = {
    paid: 'bg-green-50 text-green-700',
    pending: 'bg-yellow-50 text-yellow-700',
    failed: 'bg-red-50 text-red-700',
    refunded: 'bg-purple-50 text-purple-700',
  };

  return styles[status?.toLowerCase()] || 'bg-gray-50 text-gray-700';
};

// Delivery status colours
const getOrderStatusClasses = (status) => {
  const styles = {
    pending: 'bg-yellow-50 text-yellow-700',
    processing: 'bg-blue-50 text-blue-700',
    dispatched: 'bg-purple-50 text-purple-700',
    delivered: 'bg-green-50 text-green-700',
    cancelled: 'bg-red-50 text-red-700',
  };

  return styles[status?.toLowerCase()] || 'bg-gray-50 text-gray-700';
};

const Adminpage = () => {
  const { customer, setCustomer } = useAuth();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('overview');

  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [productsError, setProductsError] = useState('');
  // Order management state
  const [orders, setOrders] = useState([]);
  const [isLoadingOrders, setIsLoadingOrders] = useState(true);
  const [ordersError, setOrdersError] = useState('');
  const [updatingOrderId, setUpdatingOrderId] = useState(null);
  const [orderFilter, setOrderFilter] = useState('all');
  const [orderSearch, setOrderSearch] = useState('');
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  const [customers, setCustomers] = useState([]);
  const [isLoadingCustomers, setIsLoadingCustomers] = useState(true);
  const [customersError, setCustomersError] = useState('');
  // Newsletter subscribers state
  const [subscribers, setSubscribers] = useState([]);
  const [isLoadingSubscribers, setIsLoadingSubscribers] = useState(false);
  const [subscribersError, setSubscribersError] = useState('');
  // Newsletter campaign state
  const [campaignSubject, setCampaignSubject] = useState('');
  const [campaignMessage, setCampaignMessage] = useState('');
  const [isSendingCampaign, setIsSendingCampaign] = useState(false);
  const [campaignResult, setCampaignResult] = useState(null);
  const [campaignError, setCampaignError] = useState('');
  // Store settings state
  const [storeSettings, setStoreSettings] = useState({
    store_name: '',
    store_email: '',
    store_phone: '',
    store_address: '',
    store_description: '',
    store_logo_url: '',
    instagram_url: '',
    facebook_url: '',
    tiktok_url: '',
    whatsapp_url: '',
  });

  const [isLoadingSettings, setIsLoadingSettings] = useState(false);
  const [isSavingSettings, setIsSavingSettings] = useState(false);
  const [settingsError, setSettingsError] = useState('');
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);

  // Fetch products from the backend.
  // This function only fetches and returns data; it does not update React state.
  const fetchProducts = useCallback(async () => {
    const response = await fetch(`${API_URL}/products`);
    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || 'Failed to load products.');
    }

    return data.products;
  }, []);

  // Fetch orders from the backend.
  const fetchOrders = useCallback(async () => {
    const token = sessionStorage.getItem('flowLuxeToken');

    if (!token) {
      throw new Error('Your admin session has expired. Please log in again.');
    }

    const response = await fetch(`${API_URL}/admin/orders`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || 'Failed to load orders.');
    }

    return data.orders;
  }, []);

  // Update an order's delivery status.
  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      setUpdatingOrderId(orderId);
      setOrdersError('');

      const token = sessionStorage.getItem('flowLuxeToken');

      const response = await fetch(
        `${API_URL}/admin/orders/${orderId}/status`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to update order status.');
      }

      // Refresh the orders after updating.
      const updatedOrders = await fetchOrders();
      setOrders(updatedOrders);
    } catch (error) {
      console.error('Order update error:', error);
      setOrdersError(error.message || 'Unable to update order status.');
    } finally {
      setUpdatingOrderId(null);
    }
  };

  // Refresh products after adding a new product.
  const refreshProducts = useCallback(async () => {
    try {
      const updatedProducts = await fetchProducts();

      setProducts(updatedProducts);
      setProductsError('');
    } catch (error) {
      console.error('Product loading error:', error);
      setProductsError(error.message || 'Unable to load products.');
    }
  }, [fetchProducts]);

  // Load products when the dashboard opens.
  useEffect(() => {
    let isMounted = true;

    fetchProducts()
      .then((loadedProducts) => {
        if (isMounted) {
          setProducts(loadedProducts);
        }
      })
      .catch((error) => {
        if (isMounted) {
          console.error('Product loading error:', error);
          setProductsError(error.message || 'Unable to load products.');
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoadingProducts(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [fetchProducts]);

  // Load orders when the dashboard opens.
  useEffect(() => {
    let isMounted = true;

    fetchOrders()
      .then((loadedOrders) => {
        if (isMounted) {
          setOrders(loadedOrders);
        }
      })
      .catch((error) => {
        if (isMounted) {
          console.error('Order loading error:', error);
          setOrdersError(error.message || 'Unable to load orders.');
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoadingOrders(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [fetchOrders]);

  const handleDeleteProduct = async (product) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      const token = sessionStorage.getItem('flowLuxeToken');

      const response = await fetch(`${API_URL}/admin/products/${product.id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete product.');
      }

      await refreshProducts();

      toast.success('Product deleted successfully!');
    } catch (error) {
      console.error('Delete product error:', error);
      toast.error(
        error.message || 'Something went wrong while deleting the product.'
      );
    }
  };

  const fetchCustomers = useCallback(async () => {
    try {
      const token = sessionStorage.getItem('flowLuxeToken');

      if (!token) {
        throw new Error('Your admin session has expired. Please log in again.');
      }

      const response = await fetch(`${API_URL}/admin/customers`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to retrieve customers.');
      }

      setCustomers(data.customers);
      setCustomersError('');
    } catch (error) {
      console.error('FETCH CUSTOMERS ERROR:', error);
      setCustomersError(error.message || 'Unable to retrieve customers.');
    } finally {
      setIsLoadingCustomers(false);
    }
  }, []);
  useEffect(() => {
    // This effect loads customer data when the Admin page mounts.
    // State updates happen after the asynchronous API request.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchCustomers();
  }, [fetchCustomers]);

  // Format product prices in Nigerian Naira.
  const formatPrice = (price) =>
    new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0,
    }).format(Number(price));

  // Calculate dashboard statistics from retrieved orders.
  const totalOrders = orders.length;
  const filteredOrders = orders.filter((order) => {
    const matchesStatus =
      orderFilter === 'all' || order.order_status === orderFilter;

    const searchTerm = orderSearch.trim().toLowerCase();

    const matchesSearch =
      String(order.order_id).includes(searchTerm) ||
      order.customer_name?.toLowerCase().includes(searchTerm) ||
      order.customer_email?.toLowerCase().includes(searchTerm) ||
      order.delivery_phone?.toLowerCase().includes(searchTerm);

    return matchesStatus && matchesSearch;
  });

  const totalCustomers = customers.length;

  const totalRevenue = orders
    .filter((order) => order.payment_status === 'paid')
    .reduce((total, order) => total + Number(order.subtotal), 0);

  // Log out the administrator.
  const handleLogout = () => {
    sessionStorage.removeItem('flowLuxeToken');
    setCustomer(null);
    navigate('/account', { replace: true });
  };

  // Dashboard navigation items.
  const menuItems = [
    { label: 'Overview', icon: LayoutDashboard, id: 'overview' },
    { label: 'Products', icon: Package, id: 'products' },
    { label: 'Orders', icon: ShoppingBag, id: 'orders' },
    { label: 'Customers', icon: Users, id: 'customers' },
    { label: 'Newsletter', icon: Mail, id: 'newsletter' },
    { label: 'Settings', icon: Settings, id: 'settings' },
  ];

  const fetchNewsletterSubscribers = useCallback(async () => {
    try {
      setIsLoadingSubscribers(true);
      setSubscribersError('');

      const token = sessionStorage.getItem('flowLuxeToken');

      if (!token) {
        throw new Error('Your admin session has expired. Please log in again.');
      }

      const response = await fetch(`${API_URL}/admin/newsletter/subscribers`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Unable to retrieve newsletter subscribers.'
        );
      }

      setSubscribers(data.subscribers);
    } catch (error) {
      console.error('FETCH NEWSLETTER SUBSCRIBERS ERROR:', error);
      setSubscribersError(
        error.message || 'Unable to retrieve newsletter subscribers.'
      );
    } finally {
      setIsLoadingSubscribers(false);
    }
  }, []);
  useEffect(() => {
    if (activeSection !== 'newsletter') return;

    const timer = setTimeout(() => {
      fetchNewsletterSubscribers();
    }, 0);

    return () => clearTimeout(timer);
  }, [activeSection, fetchNewsletterSubscribers]);
  // Send a newsletter campaign to active subscribers.
  const handleSendNewsletterCampaign = async (e) => {
    e.preventDefault();

    if (!campaignSubject.trim() || !campaignMessage.trim()) {
      setCampaignError('Please enter both an email subject and message.');
      return;
    }

    const activeSubscribers = subscribers.filter(
      (subscriber) => subscriber.status === 'active'
    );

    if (activeSubscribers.length === 0) {
      setCampaignError(
        'There are no active subscribers to receive this campaign.'
      );
      return;
    }

    const confirmed = window.confirm(
      `You are about to send this newsletter to ${activeSubscribers.length} active subscribers. Continue?`
    );

    if (!confirmed) return;

    try {
      setIsSendingCampaign(true);
      setCampaignError('');
      setCampaignResult(null);

      const token = sessionStorage.getItem('flowLuxeToken');

      if (!token) {
        throw new Error('Your admin session has expired. Please log in again.');
      }

      // Escape HTML characters to prevent message content from injecting HTML.
      const escapedMessage = campaignMessage
        .trim()
        .replace(/[&<>"']/g, (character) => {
          const entities = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;',
          };

          return entities[character];
        });

      const formattedMessage = escapedMessage.replace(/\n/g, '<br />');

      const html = `
        <div style="font-family: Arial, sans-serif; line-height: 1.7; color: #333; max-width: 600px; margin: auto;">
          <h2 style="color: #ec4899;">FLOW LUXE</h2>
          <div style="font-size: 15px;">
            ${formattedMessage}
          </div>
          <p style="margin-top: 30px; color: #888; font-size: 12px;">
            Thank you for being part of FLOW LUXE.
          </p>
        </div>
      `;

      const response = await fetch(`${API_URL}/admin/newsletter/send`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          subject: campaignSubject.trim(),
          html,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to send newsletter campaign.');
      }

      setCampaignResult(data.results);

      setCampaignSubject('');
      setCampaignMessage('');

      if (data.results.failed > 0) {
        toast.warning(
          `Campaign completed: ${data.results.sent} sent, ${data.results.failed} failed.`
        );
      } else {
        toast.success(
          `Newsletter successfully sent to ${data.results.sent} subscribers!`
        );
      }
    } catch (error) {
      console.error('NEWSLETTER CAMPAIGN ERROR:', error);

      setCampaignError(
        error.message || 'Something went wrong while sending the campaign.'
      );

      toast.error(error.message || 'Unable to send newsletter campaign.');
    } finally {
      setIsSendingCampaign(false);
    }
  };
  const fetchSettings = useCallback(async () => {
    try {
      setIsLoadingSettings(true);
      setSettingsError('');

      const token = sessionStorage.getItem('flowLuxeToken');

      if (!token) {
        throw new Error('Your admin session has expired. Please log in again.');
      }

      const response = await fetch(`${API_URL}/admin/settings`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to retrieve store settings.');
      }

      setStoreSettings({
        store_name: data.settings.store_name || '',
        store_email: data.settings.store_email || '',
        store_phone: data.settings.store_phone || '',
        store_address: data.settings.store_address || '',
        store_description: data.settings.store_description || '',
        store_logo_url: data.settings.store_logo_url || '',
        instagram_url: data.settings.instagram_url || '',
        facebook_url: data.settings.facebook_url || '',
        tiktok_url: data.settings.tiktok_url || '',
        whatsapp_url: data.settings.whatsapp_url || '',
      });
    } catch (error) {
      console.error('FETCH SETTINGS ERROR:', error);
      setSettingsError(error.message || 'Unable to retrieve store settings.');
    } finally {
      setIsLoadingSettings(false);
    }
  }, []);
  useEffect(() => {
    if (activeSection !== 'settings') return;

    const timer = setTimeout(() => {
      fetchSettings();
    }, 0);

    return () => clearTimeout(timer);
  }, [activeSection, fetchSettings]);
  const handleSettingsChange = (e) => {
    const { name, value } = e.target;

    setStoreSettings((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSaveSettings = async (e) => {
    e.preventDefault();

    try {
      setIsSavingSettings(true);
      setSettingsError('');

      const token = sessionStorage.getItem('flowLuxeToken');

      if (!token) {
        throw new Error('Your admin session has expired. Please log in again.');
      }

      const response = await fetch(`${API_URL}/admin/settings`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(storeSettings),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to save store settings.');
      }

      setStoreSettings({
        store_name: data.settings.store_name || '',
        store_email: data.settings.store_email || '',
        store_phone: data.settings.store_phone || '',
        store_address: data.settings.store_address || '',
        store_description: data.settings.store_description || '',
        instagram_url: data.settings.instagram_url || '',
        facebook_url: data.settings.facebook_url || '',
        tiktok_url: data.settings.tiktok_url || '',
        whatsapp_url: data.settings.whatsapp_url || '',
      });

      toast.success(data.message || 'Store settings saved successfully!');
    } catch (error) {
      console.error('SAVE SETTINGS ERROR:', error);
      setSettingsError(error.message || 'Unable to save store settings.');
      toast.error(error.message || 'Unable to save store settings.');
    } finally {
      setIsSavingSettings(false);
    }
  };

  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    setIsUploadingLogo(true);

    try {
      const token = sessionStorage.getItem('flowLuxeToken');

      const response = await fetch(`${API_URL}/admin/settings/logo/upload`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Logo upload failed.');
      }

      setStoreSettings((prev) => ({
        ...prev,
        store_logo_url: data.logo.url,
      }));

      toast.success('Store logo uploaded successfully!');
    } catch (error) {
      console.error('Logo upload error:', error);
      toast.error(error.message || 'Failed to upload store logo.');
    } finally {
      setIsUploadingLogo(false);
      e.target.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f7fb] text-gray-800">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 flex-col border-r border-gray-200 bg-white px-6 py-8 md:flex">
          <div className="mb-12">
            <h1 className="text-2xl font-bold tracking-wide text-pink-400">
              FLOW LUXE
            </h1>

            <p className="mt-1 text-xs tracking-widest text-gray-400">
              ADMINISTRATION
            </p>
          </div>

          <nav className="flex-1 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              const isActive = activeSection === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                    isActive
                      ? 'bg-pink-50 text-pink-500'
                      : 'text-gray-600 hover:bg-pink-50 hover:text-pink-500'
                  }`}
                >
                  <Icon size={19} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-500 transition hover:bg-red-50"
          >
            <LogOut size={19} />
            Logout
          </button>
        </aside>

        {/* Main content */}
        <main className="min-w-0 flex-1 px-5 py-7 sm:px-8 lg:px-10">
          {/* Header */}
          <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-gray-500">Welcome back,</p>

              <h2 className="mt-1 text-2xl font-bold text-gray-900">
                {customer?.full_name || 'Administrator'}
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Here's what's happening with your store.
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50 md:hidden"
            >
              <LogOut size={17} />
              Logout
            </button>
          </header>
          {/* Overview */}

          {activeSection === 'overview' && (
            <section id="overview" className="mb-10">
              <div className="mb-5">
                <h3 className="text-lg font-bold text-gray-900">
                  Store Overview
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Your store statistics will appear here.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {/* Total Products */}
                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      Total Products
                    </span>

                    <Package className="text-pink-400" size={21} />
                  </div>

                  <p className="mt-5 text-3xl font-bold">
                    {isLoadingProducts ? '...' : products.length}
                  </p>

                  <p className="mt-2 text-xs text-gray-400">
                    Products in your catalogue
                  </p>
                </div>

                {/* Total Orders */}
                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Total Orders</span>

                    <ShoppingBag className="text-pink-500" size={21} />
                  </div>

                  <p className="mt-5 text-3xl font-bold">
                    {isLoadingOrders ? '...' : totalOrders}
                  </p>

                  <p className="mt-2 text-xs text-gray-400">Customer orders</p>
                </div>

                {/* Customers */}
                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Customers</span>

                    <Users className="text-blue-500" size={21} />
                  </div>

                  <p className="mt-5 text-3xl font-bold">
                    {isLoadingCustomers ? '...' : totalCustomers}
                  </p>

                  <p className="mt-2 text-xs text-gray-400">
                    Registered customers
                  </p>
                </div>

                {/* Revenue */}
                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Revenue</span>

                    <ArrowUpRight className="text-green-600" size={21} />
                  </div>

                  <p className="mt-5 text-3xl font-bold">
                    {isLoadingOrders ? '...' : formatPrice(totalRevenue)}
                  </p>

                  <p className="mt-2 text-xs text-gray-400">Sales revenue</p>
                </div>
              </div>
            </section>
          )}
          {/* Products */}
          {activeSection === 'products' && (
            <>
              <section id="products" className="mb-10">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      Product Management
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      Manage your FLOW LUXE clothing catalogue.
                    </p>
                  </div>

                  <button
                    onClick={() =>
                      document.getElementById('add-product')?.scrollIntoView({
                        behavior: 'smooth',
                      })
                    }
                    className="flex items-center gap-2 rounded-xl bg-pink-400 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-pink-500"
                  >
                    <Plus size={18} />
                    Add Product
                  </button>
                </div>

                <div className="mt-6">
                  {isLoadingProducts ? (
                    <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
                      Loading your products...
                    </div>
                  ) : productsError ? (
                    <div className="rounded-2xl bg-red-50 p-6 text-center text-red-600">
                      {productsError}
                    </div>
                  ) : products.length === 0 ? (
                    <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
                      No products found. Add your first product!
                    </div>
                  ) : (
                    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                      {products.map((product) => (
                        <div
                          key={product.id}
                          className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
                        >
                          {product.image_url ? (
                            <img
                              src={product.image_url}
                              alt={product.name}
                              className="h-56 w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-56 items-center justify-center bg-violet-50">
                              <Package size={45} className="text-violet-300" />
                            </div>
                          )}

                          <div className="p-5">
                            <p className="text-xs font-medium uppercase tracking-wider text-pink-500">
                              {product.category_name}
                            </p>

                            <h4 className="mt-2 font-semibold text-gray-900">
                              {product.name}
                            </h4>

                            <p className="mt-2 text-lg font-bold text-pink-400">
                              {formatPrice(product.price)}
                            </p>

                            <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                              {product.description ||
                                'No description available.'}
                            </p>

                            <p className="mt-4 text-xs text-gray-400">
                              Product ID: {product.id}
                            </p>
                            <button
                              onClick={() => {
                                setEditingProduct(product);

                                setTimeout(() => {
                                  document
                                    .getElementById('edit-product')
                                    ?.scrollIntoView({
                                      behavior: 'smooth',
                                      block: 'start',
                                    });
                                }, 100);
                              }}
                              className="mt-4 w-full rounded-xl border border-pink-200 px-4 py-2.5 text-sm font-semibold text-pink-500 transition hover:bg-pink-50"
                            >
                              Edit Product
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(product)}
                              className="mt-2 w-full rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-500 transition hover:bg-red-50"
                            >
                              Delete Product
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>
              {/* Edit Product Form */}
              {editingProduct && (
                <section id="edit-product" className="mb-10">
                  <EditProductForm
                    key={editingProduct.id}
                    product={editingProduct}
                    onCancel={() => setEditingProduct(null)}
                    onProductUpdated={async () => {
                      await refreshProducts();
                      setEditingProduct(null);
                    }}
                  />
                </section>
              )}
              {/* Add Product Form */}
              <section id="add-product" className="mb-10">
                <div className="mb-5">
                  <h3 className="text-lg font-bold text-gray-900">
                    Add a New Product
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Add a new item to your FLOW LUXE clothing catalogue.
                  </p>
                </div>

                <AdminProductForm onProductAdded={refreshProducts} />
              </section>{' '}
            </>
          )}

          {/* Orders */}
          {activeSection === 'orders' && (
            <section id="orders" className="mb-10">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    Order Management
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    View customer orders and manage delivery progress.
                  </p>
                </div>

                <span className="rounded-full bg-pink-50 px-4 py-2 text-sm font-semibold text-pink-500">
                  {orders.length} {orders.length === 1 ? 'Order' : 'Orders'}
                </span>
              </div>
              {/* Search orders */}
              <div className="mb-4">
                <input
                  type="search"
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  placeholder="Search by order ID, customer name, email or phone..."
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                />
              </div>

              {/* Order filters */}
              <div className="mb-5 flex flex-wrap gap-2">
                {[
                  { label: 'All Orders', value: 'all' },
                  { label: 'Pending', value: 'pending' },
                  { label: 'Processing', value: 'processing' },
                  { label: 'Dispatched', value: 'dispatched' },
                  { label: 'Delivered', value: 'delivered' },
                  { label: 'Cancelled', value: 'cancelled' },
                ].map((filter) => (
                  <button
                    key={filter.value}
                    type="button"
                    onClick={() => setOrderFilter(filter.value)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                      orderFilter === filter.value
                        ? 'bg-pink-500 text-white'
                        : 'bg-white text-gray-600 hover:bg-pink-50 hover:text-pink-500'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>

              {/* Order error */}
              {ordersError && (
                <div className="mb-5 rounded-xl bg-red-50 p-4 text-sm text-red-600">
                  {ordersError}
                </div>
              )}

              {/* Loading */}
              {isLoadingOrders ? (
                <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
                  Loading customer orders...
                </div>
              ) : filteredOrders.length === 0 ? (
                <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
                  <ShoppingBag
                    size={40}
                    className="mx-auto mb-3 text-pink-300"
                  />

                  <h4 className="font-semibold text-gray-800">
                    {orderSearch || orderFilter !== 'all'
                      ? 'No matching orders found'
                      : 'No orders yet'}
                  </h4>

                  <p className="mt-2 text-sm text-gray-500">
                    {orderSearch || orderFilter !== 'all'
                      ? 'Try changing your search or selecting another filter.'
                      : 'Customer orders will appear here when they make purchases.'}
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {filteredOrders.map((order) => (
                    <article
                      key={order.order_id}
                      className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
                    >
                      {/* Order header */}
                      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 p-5">
                        <div>
                          <p className="text-xs text-gray-400">
                            Order #{order.order_id}
                          </p>

                          <h4 className="mt-1 font-bold text-gray-900">
                            {order.customer_name}
                          </h4>

                          <p className="mt-1 text-sm text-gray-500">
                            {new Date(order.created_at).toLocaleString(
                              'en-NG',
                              {
                                dateStyle: 'medium',
                                timeStyle: 'short',
                              }
                            )}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <span
                            className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${getPaymentStatusClasses(order.payment_status)}`}
                          >
                            Payment: {order.payment_status}
                          </span>

                          <span
                            className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${getOrderStatusClasses(order.order_status)}`}
                          >
                            Order Status: {order.order_status}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedOrderId(
                              expandedOrderId === order.order_id
                                ? null
                                : order.order_id
                            )
                          }
                          className="rounded-xl bg-pink-50 px-4 py-2 text-sm font-semibold text-pink-600 transition hover:bg-pink-100"
                        >
                          {expandedOrderId === order.order_id
                            ? 'Hide Details'
                            : 'View Details'}
                        </button>
                      </div>

                      {/* Order details */}
                      {expandedOrderId === order.order_id && (
                        <div className="grid gap-6 p-5 lg:grid-cols-2">
                          {/* Customer and delivery */}
                          <div>
                            <h5 className="mb-3 font-semibold text-gray-800">
                              Customer & Delivery Details
                            </h5>

                            <div className="space-y-2 text-sm text-gray-600">
                              <p>
                                <span className="font-medium text-gray-800">
                                  Customer:
                                </span>{' '}
                                {order.customer_name}
                              </p>

                              <p>
                                <span className="font-medium text-gray-800">
                                  Email:
                                </span>{' '}
                                {order.customer_email}
                              </p>

                              <p>
                                <span className="font-medium text-gray-800">
                                  Recipient:
                                </span>{' '}
                                {order.delivery_name}
                              </p>

                              <p>
                                <span className="font-medium text-gray-800">
                                  Phone:
                                </span>{' '}
                                {order.delivery_phone}
                              </p>

                              <p>
                                <span className="font-medium text-gray-800">
                                  Address:
                                </span>{' '}
                                {order.delivery_address}, {order.delivery_city},{' '}
                                {order.delivery_state}
                              </p>
                            </div>
                          </div>

                          {/* Purchased products */}
                          <div>
                            <h5 className="mb-3 font-semibold text-gray-800">
                              Purchased Products
                            </h5>

                            <div className="space-y-3">
                              {order.items.map((item) => (
                                <div
                                  key={item.id}
                                  className="flex justify-between gap-3 rounded-xl bg-gray-50 p-3"
                                >
                                  <div>
                                    <p className="text-sm font-semibold text-gray-800">
                                      {item.productName}
                                    </p>

                                    <p className="mt-1 text-xs text-gray-500">
                                      {item.size && (
                                        <span className="mr-2 font-semibold text-pink-600">
                                          Size: {item.size}
                                        </span>
                                      )}
                                      {formatPrice(item.unitPrice)} ×{' '}
                                      {item.quantity}
                                    </p>
                                  </div>

                                  <p className="text-sm font-semibold text-gray-800">
                                    {formatPrice(item.subtotal)}
                                  </p>
                                </div>
                              ))}
                            </div>

                            <div className="mt-4 flex justify-between border-t border-gray-100 pt-4">
                              <span className="font-semibold text-gray-700">
                                Product Subtotal
                              </span>

                              <span className="font-bold text-pink-500">
                                {formatPrice(order.subtotal)}
                              </span>
                            </div>

                            <p className="mt-2 text-xs text-gray-400">
                              Delivery charges are arranged separately.
                            </p>
                          </div>
                        </div>
                      )}
                      {/* Update delivery status */}
                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 bg-gray-50 p-5">
                        <label
                          htmlFor={`order-status-${order.order_id}`}
                          className="text-sm font-semibold text-gray-700"
                        >
                          Update Delivery Status
                        </label>

                        <div className="flex items-center gap-3">
                          <select
                            id={`order-status-${order.order_id}`}
                            value={order.order_status}
                            disabled={updatingOrderId === order.order_id}
                            onChange={(e) =>
                              updateOrderStatus(order.order_id, e.target.value)
                            }
                            className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-pink-400 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="dispatched">Dispatched</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                          </select>

                          {updatingOrderId === order.order_id && (
                            <span className="text-xs text-pink-500">
                              Updating...
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* CUSTOMERS SECTION */}
          {activeSection === 'customers' && (
            <section id="customers" className="mb-10 space-y-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Customers</h2>
                  <p className="text-gray-500">
                    View and manage your registered customers.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setIsLoadingCustomers(true);
                    fetchCustomers();
                  }}
                  className="rounded-lg border px-4 py-2 hover:bg-gray-100"
                >
                  Refresh Customers
                </button>
              </div>

              {isLoadingCustomers ? (
                <p className="text-gray-500">Loading customers...</p>
              ) : customersError ? (
                <p className="text-red-500">{customersError}</p>
              ) : customers.length === 0 ? (
                <p className="text-gray-500">No customers found.</p>
              ) : (
                <div className="grid gap-4">
                  {customers.map((customer) => (
                    <div
                      key={customer.id}
                      className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h3 className="text-lg font-semibold">
                            {customer.full_name}
                          </h3>

                          <p className="text-sm text-gray-500">
                            Customer ID: {customer.id}
                          </p>
                        </div>

                        <span className="w-fit rounded-full bg-purple-100 px-3 py-1 text-sm text-purple-700">
                          {customer.total_orders} Orders
                        </span>
                      </div>

                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        <div>
                          <p className="text-sm text-gray-500">Email</p>
                          <p className="break-all font-medium">
                            {customer.email}
                          </p>
                        </div>

                        <div>
                          <p className="text-sm text-gray-500">Phone</p>
                          <p className="font-medium">
                            {customer.phone || 'Not provided'}
                          </p>
                        </div>

                        <div>
                          <p className="text-sm text-gray-500">Total Spent</p>
                          <p className="font-semibold">
                            {formatPrice(Number(customer.total_spent))}
                          </p>
                        </div>

                        <div>
                          <p className="text-sm text-gray-500">Registered</p>
                          <p className="font-medium">
                            {new Date(customer.created_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Newsletter */}
          {activeSection === 'newsletter' && (
            <section className="mb-10 space-y-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Newsletter Management
                  </h2>

                  <p className="mt-1 text-gray-500">
                    Manage subscribers and send email campaigns to your
                    customers.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={fetchNewsletterSubscribers}
                  disabled={isLoadingSubscribers}
                  className="rounded-lg bg-black px-5 py-2.5 text-white transition hover:bg-gray-800 disabled:opacity-50"
                >
                  {isLoadingSubscribers
                    ? 'Refreshing...'
                    : 'Refresh Subscribers'}
                </button>
              </div>

              {/* Subscriber statistics */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-gray-200 bg-white p-6">
                  <p className="text-sm text-gray-500">Total Subscribers</p>

                  <h3 className="mt-2 text-3xl font-bold text-gray-900">
                    {subscribers.length}
                  </h3>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-6">
                  <p className="text-sm text-gray-500">Active Subscribers</p>

                  <h3 className="mt-2 text-3xl font-bold text-green-600">
                    {
                      subscribers.filter(
                        (subscriber) => subscriber.status === 'active'
                      ).length
                    }
                  </h3>
                </div>
              </div>

              {/* Newsletter Campaign Composer */}
              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-gray-900">
                    Compose Newsletter
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Write an email and send it to your active FLOW LUXE
                    subscribers.
                  </p>
                </div>

                <form
                  onSubmit={handleSendNewsletterCampaign}
                  className="space-y-5"
                >
                  {/* Email subject */}
                  <div>
                    <label
                      htmlFor="campaign_subject"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      Email Subject
                    </label>

                    <input
                      id="campaign_subject"
                      type="text"
                      required
                      maxLength={200}
                      value={campaignSubject}
                      onChange={(e) => {
                        setCampaignSubject(e.target.value);
                        setCampaignError('');
                      }}
                      placeholder="e.g. New Arrivals at FLOW LUXE!"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                    />
                  </div>

                  {/* Email message */}
                  <div>
                    <label
                      htmlFor="campaign_message"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      Newsletter Message
                    </label>

                    <textarea
                      id="campaign_message"
                      required
                      rows={9}
                      maxLength={10000}
                      value={campaignMessage}
                      onChange={(e) => {
                        setCampaignMessage(e.target.value);
                        setCampaignError('');
                      }}
                      placeholder="Write your newsletter message here..."
                      className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                    />

                    <p className="mt-2 text-xs text-gray-400">
                      {campaignMessage.length}/10000 characters
                    </p>
                  </div>

                  {/* Campaign error */}
                  {campaignError && (
                    <div
                      role="alert"
                      className="rounded-xl bg-red-50 p-4 text-sm text-red-600"
                    >
                      {campaignError}
                    </div>
                  )}

                  {/* Campaign results */}
                  {campaignResult && (
                    <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
                      <h4 className="font-bold text-gray-900">
                        Campaign Results
                      </h4>

                      <div className="mt-4 grid grid-cols-3 gap-3">
                        <div>
                          <p className="text-xs text-gray-500">Total</p>
                          <p className="mt-1 text-xl font-bold text-gray-900">
                            {campaignResult.total}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500">Sent</p>
                          <p className="mt-1 text-xl font-bold text-green-600">
                            {campaignResult.sent}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500">Failed</p>
                          <p className="mt-1 text-xl font-bold text-red-600">
                            {campaignResult.failed}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Send button */}
                  <div className="border-t border-gray-100 pt-5">
                    <button
                      type="submit"
                      disabled={
                        isSendingCampaign ||
                        !campaignSubject.trim() ||
                        !campaignMessage.trim() ||
                        subscribers.filter(
                          (subscriber) => subscriber.status === 'active'
                        ).length === 0
                      }
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-pink-400 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-pink-500 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                    >
                      <Mail size={18} />

                      {isSendingCampaign
                        ? 'Sending Newsletter...'
                        : 'Send Newsletter'}
                    </button>

                    <p className="mt-3 text-xs text-gray-400">
                      This campaign will be sent to active subscribers only.
                    </p>
                  </div>
                </form>
              </div>

              {/* Subscribers list */}
              <div>
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-gray-900">
                    Subscriber List
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    People who have subscribed to your store updates.
                  </p>
                </div>

                {isLoadingSubscribers ? (
                  <p className="py-8 text-center text-gray-500">
                    Loading subscribers...
                  </p>
                ) : subscribersError ? (
                  <p className="rounded-lg bg-red-50 p-4 text-red-600">
                    {subscribersError}
                  </p>
                ) : subscribers.length === 0 ? (
                  <p className="rounded-xl bg-white p-6 text-center text-gray-500">
                    No newsletter subscribers yet.
                  </p>
                ) : (
                  <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                    <table className="w-full text-left">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="p-4 text-sm font-semibold text-gray-600">
                            Email
                          </th>

                          <th className="p-4 text-sm font-semibold text-gray-600">
                            Status
                          </th>

                          <th className="p-4 text-sm font-semibold text-gray-600">
                            Date Subscribed
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        {subscribers.map((subscriber) => (
                          <tr
                            key={subscriber.id}
                            className="border-t border-gray-100"
                          >
                            <td className="p-4 text-sm text-gray-800">
                              {subscriber.email}
                            </td>

                            <td className="p-4">
                              <span
                                className={`rounded-full px-3 py-1 text-xs font-medium ${
                                  subscriber.status === 'active'
                                    ? 'bg-green-100 text-green-700'
                                    : 'bg-gray-100 text-gray-600'
                                }`}
                              >
                                {subscriber.status}
                              </span>
                            </td>

                            <td className="p-4 text-sm text-gray-600">
                              {new Date(
                                subscriber.subscribed_at
                              ).toLocaleDateString('en-NG', {
                                dateStyle: 'medium',
                              })}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Settings */}
          {activeSection === 'settings' && (
            <section id="settings" className="mb-10 max-w-3xl">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900">
                  Store Information
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Manage your FLOW LUXE store details and contact information.
                </p>
              </div>

              {settingsError && (
                <div
                  role="alert"
                  className="mb-5 rounded-xl bg-red-50 p-4 text-sm text-red-600"
                >
                  {settingsError}
                </div>
              )}

              {isLoadingSettings ? (
                <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
                  Loading store settings...
                </div>
              ) : (
                <form
                  onSubmit={handleSaveSettings}
                  className="space-y-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
                >
                  {/* Store Logo */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Store Logo
                    </label>

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      {/* Logo Preview */}
                      <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                        {storeSettings.store_logo_url ? (
                          <img
                            src={storeSettings.store_logo_url}
                            alt="Store Logo"
                            className="h-full w-full object-contain p-2"
                          />
                        ) : (
                          <span className="text-xs text-gray-400">
                            No logo uploaded
                          </span>
                        )}
                      </div>

                      {/* Upload Button */}
                      <div>
                        <label
                          htmlFor="store_logo"
                          className={`inline-block cursor-pointer rounded-xl bg-pink-400 px-5 py-3 text-sm font-semibold text-white transition hover:bg-pink-500 ${
                            isUploadingLogo
                              ? 'pointer-events-none opacity-60'
                              : ''
                          }`}
                        >
                          {isUploadingLogo
                            ? 'Uploading Logo...'
                            : storeSettings.store_logo_url
                              ? 'Replace Logo'
                              : 'Upload Logo'}
                        </label>

                        <input
                          id="store_logo"
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={handleLogoUpload}
                          disabled={isUploadingLogo}
                          className="hidden"
                        />

                        <p className="mt-2 text-xs text-gray-500">
                          JPEG, PNG or WebP. Maximum file size: 5MB.
                        </p>
                      </div>
                    </div>
                  </div>
                  {/* Store Name */}
                  <div>
                    <label
                      htmlFor="store_name"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      Store Name
                    </label>

                    <input
                      id="store_name"
                      name="store_name"
                      type="text"
                      required
                      maxLength={150}
                      value={storeSettings.store_name}
                      onChange={handleSettingsChange}
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                      placeholder="Enter your store name"
                    />
                  </div>

                  {/* Store Email */}
                  <div>
                    <label
                      htmlFor="store_email"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      Store Email
                    </label>

                    <input
                      id="store_email"
                      name="store_email"
                      type="email"
                      value={storeSettings.store_email}
                      onChange={handleSettingsChange}
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                      placeholder="Enter your store email"
                    />
                  </div>

                  {/* Store Phone */}
                  <div>
                    <label
                      htmlFor="store_phone"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      Store Phone Number
                    </label>

                    <input
                      id="store_phone"
                      name="store_phone"
                      type="tel"
                      value={storeSettings.store_phone}
                      onChange={handleSettingsChange}
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  {/* Store Address */}
                  <div>
                    <label
                      htmlFor="store_address"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      Store Address
                    </label>

                    <textarea
                      id="store_address"
                      name="store_address"
                      rows={3}
                      value={storeSettings.store_address}
                      onChange={handleSettingsChange}
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                      placeholder="Enter your store address"
                    />
                  </div>

                  {/* Store Description */}
                  <div>
                    <label
                      htmlFor="store_description"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      Store Description
                    </label>

                    <textarea
                      id="store_description"
                      name="store_description"
                      rows={4}
                      value={storeSettings.store_description}
                      onChange={handleSettingsChange}
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                      placeholder="Describe your store..."
                    />
                  </div>

                  {/* Social Media Links */}
                  <div className="border-t border-gray-100 pt-5">
                    <h4 className="mb-4 text-base font-bold text-gray-900">
                      Social Media Links
                    </h4>

                    {/* Instagram */}
                    <div className="mb-4">
                      <label
                        htmlFor="instagram_url"
                        className="mb-2 block text-sm font-semibold text-gray-700"
                      >
                        Instagram URL
                      </label>
                      <input
                        id="instagram_url"
                        name="instagram_url"
                        type="url"
                        value={storeSettings.instagram_url}
                        onChange={handleSettingsChange}
                        placeholder="https://www.instagram.com/yourstore"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                      />
                    </div>

                    {/* Facebook */}
                    <div className="mb-4">
                      <label
                        htmlFor="facebook_url"
                        className="mb-2 block text-sm font-semibold text-gray-700"
                      >
                        Facebook URL
                      </label>
                      <input
                        id="facebook_url"
                        name="facebook_url"
                        type="url"
                        value={storeSettings.facebook_url}
                        onChange={handleSettingsChange}
                        placeholder="https://www.facebook.com/yourstore"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                      />
                    </div>

                    {/* TikTok */}
                    <div className="mb-4">
                      <label
                        htmlFor="tiktok_url"
                        className="mb-2 block text-sm font-semibold text-gray-700"
                      >
                        TikTok URL
                      </label>
                      <input
                        id="tiktok_url"
                        name="tiktok_url"
                        type="url"
                        value={storeSettings.tiktok_url}
                        onChange={handleSettingsChange}
                        placeholder="https://www.tiktok.com/@yourstore"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                      />
                    </div>

                    {/* WhatsApp */}
                    <div>
                      <label
                        htmlFor="whatsapp_url"
                        className="mb-2 block text-sm font-semibold text-gray-700"
                      >
                        WhatsApp Link
                      </label>
                      <input
                        id="whatsapp_url"
                        name="whatsapp_url"
                        type="url"
                        value={storeSettings.whatsapp_url}
                        onChange={handleSettingsChange}
                        placeholder="https://wa.me/234..."
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                      />
                    </div>
                  </div>

                  {/* Save Button */}
                  <div className="border-t border-gray-100 pt-5">
                    <button
                      type="submit"
                      disabled={isSavingSettings}
                      className="rounded-xl bg-pink-400 px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-pink-500 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSavingSettings ? 'Saving...' : 'Save Changes'}
                    </button>
                  </div>
                </form>
              )}
            </section>
          )}
        </main>
      </div>
    </div>
  );
};

export default Adminpage;
