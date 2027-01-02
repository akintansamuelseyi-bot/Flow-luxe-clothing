import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PackageSearch,
  ArrowRight,
  CheckCircle2,
  Circle,
  Truck,
} from 'lucide-react';
import track from '../assets/img-tracking.jpg';
import { API_URL } from '../services/api';

const Trackpage = () => {
  const [orderId, setOrderId] = useState('');
  const [email, setEmail] = useState('');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError('');
    setOrder(null);

    try {
      const response = await fetch(`${API_URL}/orders/track`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          orderId: orderId.trim(),
          email: email.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to find your order.');
      }

      setOrder(data.order);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const steps = ['pending', 'processing', 'dispatched', 'delivered'];
  const currentStatus = String(order?.order_status || '').toLowerCase();
  const currentStep = steps.indexOf(currentStatus);

  const formatPrice = (amount) =>
    `₦${Number(amount || 0).toLocaleString('en-NG', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    })}`;

  return (
    <section className="min-h-screen w-full bg-violet-50 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-12 text-center">
          <span className="inline-block rounded-full bg-white px-5 py-2 text-sm font-semibold text-pink-600 shadow-sm">
            ORDER TRACKING
          </span>

          <h1 className="mt-5 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
            Track Your <span className="text-pink-500">Order</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
            Your FLOW LUXE order is on its way. Enter your order details below
            to check its delivery progress.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl items-center gap-10 rounded-3xl border border-white/80 bg-white/70 p-5 shadow-[8px_8px_25px_#ddd5e8,-8px_-8px_25px_#ffffff] sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10">
          <div className="overflow-hidden rounded-2xl">
            <img
              src={track}
              alt="Track your FLOW LUXE order"
              className="h-64 w-full object-cover sm:h-80 lg:h-105"
            />
          </div>

          <div>
            <div className="mb-7">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-pink-600">
                <PackageSearch size={25} />
              </div>

              <h2 className="text-2xl font-bold text-gray-900">
                Find Your Order
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Please provide your order ID and the email address used when
                placing your order.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="orderId"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Order ID
                </label>

                <input
                  id="orderId"
                  type="text"
                  inputMode="numeric"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  placeholder="Enter your order ID"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-pink-400 focus:bg-white focus:ring-2 focus:ring-pink-100"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Billing Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your billing email"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-pink-400 focus:bg-white focus:ring-2 focus:ring-pink-100"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-gray-900 px-6 py-4 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-pink-600 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? 'Checking Order...' : 'Track My Order'}
                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            {error && (
              <p
                role="alert"
                className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-600"
              >
                {error}
              </p>
            )}

            {order && (
              <div className="mt-7 rounded-2xl border border-gray-200 bg-white p-5">
                <h3 className="text-lg font-bold text-gray-900">
                  Order #{order.order_id}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Placed on{' '}
                  {new Date(order.created_at).toLocaleDateString('en-NG')}
                </p>

                <div className="mt-4 flex justify-between gap-3 text-sm">
                  <span className="text-gray-500">Order Status</span>
                  <strong className="capitalize text-pink-600">
                    {currentStatus}
                  </strong>
                </div>

                <div className="mt-2 flex justify-between gap-3 text-sm">
                  <span className="text-gray-500">Payment Status</span>
                  <strong className="capitalize text-gray-900">
                    {order.payment_status}
                  </strong>
                </div>

                <div className="mt-2 flex justify-between gap-3 text-sm">
                  <span className="text-gray-500">Order Total</span>
                  <strong className="text-gray-900">
                    {formatPrice(order.subtotal)}
                  </strong>
                </div>

                <div className="mt-6">
                  <h4 className="mb-4 font-semibold text-gray-900">
                    Order Progress
                  </h4>

                  {currentStatus === 'cancelled' ? (
                    <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
                      This order has been cancelled.
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {steps.map((step, index) => (
                        <div key={step} className="flex items-center gap-3">
                          {index <= currentStep ? (
                            <CheckCircle2
                              className="text-green-600"
                              size={21}
                            />
                          ) : (
                            <Circle className="text-gray-300" size={21} />
                          )}

                          <span
                            className={`text-sm capitalize ${
                              index <= currentStep
                                ? 'font-semibold text-gray-900'
                                : 'text-gray-400'
                            }`}
                          >
                            {step}
                          </span>

                          {step === 'dispatched' && (
                            <Truck size={17} className="text-pink-500" />
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-6 border-t border-gray-100 pt-4">
                  <h4 className="mb-3 font-semibold text-gray-900">
                    Order Items
                  </h4>

                  {order.items?.map((item, index) => (
                    <div
                      key={index}
                      className="mb-3 flex justify-between gap-3 text-sm"
                    >
                      <div>
                        <p className="font-medium text-gray-800">
                          {item.productName}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {item.size && (
                            <span>
                              Size: {item.size} <span className="mx-1">·</span>
                            </span>
                          )}
                          Quantity: {item.quantity}
                        </p>
                      </div>
                      <strong className="text-gray-900">
                        {formatPrice(item.subtotal)}
                      </strong>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <p className="mt-6 text-center text-sm text-gray-500">
              Need assistance?{' '}
              <a
                href="https://wa.me/2349163402353"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-pink-600 hover:text-pink-700"
              >
                Contact us on WhatsApp
              </a>
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-gray-600">
            Thank you for shopping with FLOW LUXE.
          </p>

          <Link
            to="/shop"
            className="mt-3 inline-block text-sm font-semibold text-pink-600 hover:underline"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Trackpage;
