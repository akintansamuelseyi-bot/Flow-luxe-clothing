import { Fragment, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../context/useAuth';
import logo from '../assets/flow new design.png';
import { API_URL } from '../services/api';

const Account = () => {
  const { customer, setCustomer, isCheckingAuth } = useAuth();
  const [orders, setOrders] = useState([]);
  const [isLoadingOrders, setIsLoadingOrders] = useState(false);
  const [ordersError, setOrdersError] = useState('');
  const navigate = useNavigate();
  // Controls whether Login or Register is displayed
  const [activeTab, setActiveTab] = useState('register');

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Keep a reference to the form before the async request
    const form = event.currentTarget;
    const formData = new FormData(form);

    const email = formData.get('email');
    const password = formData.get('password');

    // Prepare the correct data for each operation
    const customerData = isRegister
      ? {
          full_name: formData.get('full_name'),
          email,
          phone: formData.get('phone') || null,
          password,
        }
      : {
          email,
          password,
        };

    // Choose the correct backend endpoint
    const endpoint = isRegister
      ? `${API_URL}/customers`
      : `${API_URL}/auth/login`;
    try {
      setIsSubmitting(true);
      setMessage({ type: '', text: '' });

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(customerData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong.');
      }

      // Save token and retrieve customer profile after login
      if (!isRegister && data.token) {
        sessionStorage.setItem('flowLuxeToken', data.token);

        const profileResponse = await fetch(`${API_URL}/auth/me`, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${data.token}`,
          },
        });

        const profileData = await profileResponse.json();

        if (!profileResponse.ok) {
          throw new Error(
            profileData.message || 'Unable to retrieve customer profile.'
          );
        }

        setCustomer(profileData.customer);
      }

      setMessage({
        type: 'success',
        text: data.message,
      });
      // Check whether the logged-in customer is an administrator.
      const adminResponse = await fetch(`${API_URL}/admin/me`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${data.token}`,
        },
      });

      if (adminResponse.ok) {
        const adminData = await adminResponse.json();

        if (adminData.isAdmin === true) {
          navigate('/admin', { replace: true });
          return;
        }
      }
      // Clear the form after successful submission
      form.reset();
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.message || 'Something went wrong. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Controls password visibility
  const [showPassword, setShowPassword] = useState(false);
  // Stores success and error messages
  const [message, setMessage] = useState({
    type: '',
    text: '',
  });

  // Controls the submit button while registration is processing
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isRegister = activeTab === 'register';
  useEffect(() => {
    const fetchMyOrders = async () => {
      const token = sessionStorage.getItem('flowLuxeToken');

      if (!customer || !token) return;

      try {
        setIsLoadingOrders(true);
        setOrdersError('');

        const response = await fetch(`${API_URL}/orders/my-orders`, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load your orders.');
        }

        setOrders(data.orders || []);
      } catch (error) {
        setOrdersError(error.message || 'Unable to load your orders.');
      } finally {
        setIsLoadingOrders(false);
      }
    };

    fetchMyOrders();
  }, [customer]);
  // Restore customer session when the account page loads

  const handleLogout = () => {
    sessionStorage.removeItem('flowLuxeToken');
    setCustomer(null);
    setActiveTab('login');
    setMessage({ type: 'success', text: 'You have logged out.' });
    navigate('/');
  };

  if (isCheckingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-violet-50">
        <p className="text-lg font-medium text-gray-600">
          Checking your account...
        </p>
      </div>
    );
  }

  if (customer) {
    return (
      <div className="min-h-screen bg-violet-50 px-4 py-12">
        <div className="mx-auto max-w-md rounded-3xl bg-white p-8 shadow-xl">
          <img
            src={logo}
            alt="FLOW LUXE"
            className="mx-auto mb-6 h-16 w-auto"
          />

          <h1 className="text-2xl font-semibold text-gray-800">
            Welcome, {customer.full_name}!
          </h1>

          <p className="mt-3 text-gray-500">{customer.email}</p>

          <p className="mt-2 text-sm text-gray-500">
            Phone: {customer.phone || 'Not provided'}
          </p>
          {/* Customer Order History */}

          <div className="mt-10 border-t border-gray-100 pt-8 text-left">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                  My Orders
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Keep track of your purchases and delivery progress.
                </p>
              </div>

              <span className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-700">
                {orders.length} {orders.length === 1 ? 'Order' : 'Orders'}
              </span>
            </div>

            {isLoadingOrders && (
              <p className="mt-6 text-sm text-gray-500">
                Loading your orders...
              </p>
            )}

            {ordersError && (
              <p className="mt-6 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
                {ordersError}
              </p>
            )}

            {!isLoadingOrders && !ordersError && orders.length === 0 && (
              <div className="mt-6 rounded-2xl border border-dashed border-gray-300 bg-gray-50 px-5 py-10 text-center">
                <p className="font-semibold text-gray-800">No orders yet</p>
                <p className="mt-2 text-sm text-gray-500">
                  Your purchases will appear here when you place your first
                  order.
                </p>
              </div>
            )}

            {!isLoadingOrders && !ordersError && orders.length > 0 && (
              <div className="mt-6 space-y-5">
                {orders.map((order) => {
                  const statusStyles = {
                    pending: 'bg-amber-50 text-amber-700 ring-amber-200',
                    processing: 'bg-blue-50 text-blue-700 ring-blue-200',
                    dispatched: 'bg-indigo-50 text-indigo-700 ring-indigo-200',
                    delivered: 'bg-green-50 text-green-700 ring-green-200',
                    cancelled: 'bg-red-50 text-red-700 ring-red-200',
                  };

                  const paymentStyles =
                    order.payment_status === 'paid'
                      ? 'bg-green-50 text-green-700'
                      : 'bg-amber-50 text-amber-700';
                  const trackingSteps = [
                    'pending',
                    'processing',
                    'dispatched',
                    'delivered',
                  ];

                  const currentStep = trackingSteps.indexOf(order.order_status);

                  return (
                    <div
                      key={order.order_id}
                      className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 bg-gray-50/70 px-5 py-4">
                        <div>
                          <h3 className="font-bold text-gray-900">
                            Order #{order.order_id}
                          </h3>
                          <p className="text-gray-500">
                            {new Date(order.created_at).toLocaleString(
                              'en-NG',
                              {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric',
                                hour: 'numeric',
                                minute: '2-digit',
                                hour12: true,
                                timeZone: 'Africa/Lagos',
                              }
                            )}
                          </p>
                        </div>

                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ring-1 ${
                            statusStyles[order.order_status] ||
                            'bg-gray-100 text-gray-700 ring-gray-200'
                          }`}
                        >
                          {order.order_status}
                        </span>
                      </div>

                      <div className="space-y-4 px-5 py-5">
                        {order.order_status === 'cancelled' ? (
                          <div className="rounded-xl bg-red-50 p-4">
                            <p className="text-sm font-semibold text-red-700">
                              This order has been cancelled.
                            </p>
                          </div>
                        ) : (
                          <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                            <p className="mb-5 text-sm font-semibold text-gray-800">
                              Order Progress
                            </p>

                            <div className="flex items-center">
                              {trackingSteps.map((step, index) => {
                                const completed = currentStep >= index;

                                return (
                                  <Fragment key={step}>
                                    <div className="flex flex-1 flex-col items-center">
                                      <div
                                        className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                                          completed
                                            ? 'bg-green-600 text-white'
                                            : 'bg-gray-200 text-gray-500'
                                        }`}
                                      >
                                        {completed ? '✓' : index + 1}
                                      </div>

                                      <span
                                        className={`mt-2 text-center text-[10px] font-medium capitalize sm:text-xs ${
                                          completed
                                            ? 'text-green-700'
                                            : 'text-gray-400'
                                        }`}
                                      >
                                        {step === 'pending' ? 'Placed' : step}
                                      </span>
                                    </div>

                                    {index < trackingSteps.length - 1 && (
                                      <div
                                        className={`mb-5 h-1 flex-1 rounded-full ${
                                          currentStep > index
                                            ? 'bg-green-600'
                                            : 'bg-gray-200'
                                        }`}
                                      />
                                    )}
                                  </Fragment>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        <div>
                          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                            Order Items
                          </p>

                          <div className="space-y-3">
                            {order.items.map((item) => (
                              <div
                                key={item.id}
                                className="flex items-start justify-between gap-4 text-sm"
                              >
                                <div>
                                  <p className="font-medium text-gray-800">
                                    {item.productName}
                                  </p>
                                  <p className="mt-1 text-xs text-gray-500">
                                    {item.size && (
                                      <span>
                                        Size: {item.size}{' '}
                                        <span className="mx-1">·</span>
                                      </span>
                                    )}
                                    Quantity: {item.quantity}
                                  </p>
                                </div>

                                <span className="whitespace-nowrap font-semibold text-gray-800">
                                  ₦
                                  {Number(item.subtotal).toLocaleString(
                                    'en-NG'
                                  )}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <details className="group border-t border-gray-100 pt-4">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-gray-700">
                            <span>View Delivery Details</span>
                            <span className="text-gray-400 transition-transform group-open:rotate-180">
                              ▼
                            </span>
                          </summary>

                          <div className="mt-4 space-y-3 rounded-xl bg-gray-50 p-4 text-sm">
                            <div>
                              <p className="text-xs text-gray-500">
                                Delivery Name
                              </p>
                              <p className="mt-1 font-medium text-gray-800">
                                {order.delivery_name}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs text-gray-500">
                                Delivery Address
                              </p>
                              <p className="mt-1 font-medium text-gray-800">
                                {order.delivery_address}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs text-gray-500">
                                City / State
                              </p>
                              <p className="mt-1 font-medium text-gray-800">
                                {order.delivery_city}, {order.delivery_state}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs text-gray-500">
                                Delivery Phone
                              </p>
                              <p className="mt-1 font-medium text-gray-800">
                                {order.delivery_phone}
                              </p>
                            </div>
                          </div>
                        </details>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
                          <div>
                            <p className="text-xs text-gray-500">
                              Payment Status
                            </p>
                            <span
                              className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-semibold capitalize ${paymentStyles}`}
                            >
                              {order.payment_status}
                            </span>
                          </div>

                          <div className="text-right">
                            <p className="text-xs text-gray-500">Order Total</p>
                            <p className="mt-1 text-lg font-bold text-gray-900">
                              ₦{Number(order.subtotal).toLocaleString('en-NG')}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="mt-8 w-full rounded-xl bg-pink-400 py-3 font-semibold text-white hover:bg-pink-500"
          >
            Logout
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-violet-50 px-4 py-8 sm:px-6 lg:py-12">
      <div className="mx-auto max-w-md">
        {/* Logo and welcome message */}
        <div className="mb-8 text-center">
          <a href="/">
            <img
              src={logo}
              alt="FLOW LUXE"
              className="mx-auto mb-5 h-16 w-auto object-contain"
            />
          </a>

          <h1 className="text-3xl font-semibold text-gray-800">
            Welcome to FLOW LUXE
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Your Style. Your Confidence. Your FLOW.
          </p>
        </div>

        {/* Account card */}
        <div className="rounded-3xl border border-white bg-white p-6 shadow-xl shadow-violet-100 sm:p-8">
          {/* Login and Register toggle */}
          <div className="mb-8 grid grid-cols-2 rounded-xl bg-violet-50 p-1">
            <button
              type="button"
              onClick={() => {
                setActiveTab('login');
                setShowPassword(false);
              }}
              className={`rounded-lg py-3 text-sm font-semibold transition-all duration-300 ${
                activeTab === 'login'
                  ? 'bg-white text-pink-400 shadow'
                  : 'text-gray-500 hover:text-pink-500'
              }`}
            >
              Login
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('register');
                setShowPassword(false);
              }}
              className={`rounded-lg py-3 text-sm font-semibold transition-all duration-300 ${
                activeTab === 'register'
                  ? 'bg-white text-pink-400 shadow'
                  : 'text-gray-500 hover:text-pink-500'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Form heading */}
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-gray-800">
              {isRegister ? 'Create your account' : 'Welcome back'}
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              {isRegister
                ? 'Join FLOW LUXE and discover your style.'
                : 'Log in to access your FLOW LUXE account.'}
            </p>
          </div>

          {/* Account form */}
          <form onSubmit={handleSubmit}>
            {message.text && (
              <div
                role="alert"
                className={`mb-5 rounded-xl p-3 text-sm ${
                  message.type === 'success'
                    ? 'bg-green-50 text-green-700'
                    : 'bg-red-50 text-red-600'
                }`}
              >
                {message.text}
              </div>
            )}
            {/* Registration-only fields */}
            {isRegister && (
              <>
                <div className="mb-5">
                  <label
                    htmlFor="full_name"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Full Name
                  </label>

                  <input
                    type="text"
                    id="full_name"
                    name="full_name"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                  />
                </div>

                <div className="mb-5">
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="Enter your phone number"
                    autoComplete="tel"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-violet-100"
                  />
                </div>
              </>
            )}

            {/* Email field */}
            <div className="mb-5">
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Email Address
              </label>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email address"
                autoComplete="email"
                required
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-violet-100"
              />
            </div>

            {/* Password field */}
            <div className="mb-6">
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  autoComplete={
                    isRegister ? 'new-password' : 'current-password'
                  }
                  minLength={8}
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 pr-20 outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-violet-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-pink-400 hover:text-pink-500"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {/* Forgot password - login only */}
            {!isRegister && (
              <div className="mb-6 text-right">
                <button
                  type="button"
                  className="text-sm font-medium text-pink-400 hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            {/* Submit button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-pink-400 py-3.5 font-semibold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:bg-pink-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting
                ? 'Please wait...'
                : isRegister
                  ? 'Create Account'
                  : 'Login'}
            </button>
          </form>

          {/* Switch account option */}
          <p className="mt-7 text-center text-sm text-gray-500">
            {isRegister ? 'Already have an account?' : "Don't have an account?"}

            <button
              type="button"
              onClick={() => setActiveTab(isRegister ? 'login' : 'register')}
              className="ml-1 font-semibold text-pink-500 hover:underline"
            >
              {isRegister ? 'Login' : 'Create Account'}
            </button>
          </p>
        </div>

        {/* Return to shopping */}
        <p className="mt-7 text-center text-sm text-gray-500">
          <a href="/shop" className="font-medium text-pink-500 hover:underline">
            ← Continue Shopping
          </a>
        </p>
      </div>
    </div>
  );
};

export default Account;
