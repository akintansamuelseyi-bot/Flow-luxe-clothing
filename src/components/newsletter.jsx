import { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setMessage('Please enter your email address.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage('Please enter a valid email address.');
      return;
    }

    setIsLoading(true);
    setMessage('');

    try {
      const response = await fetch(
        'http://localhost:5000/api/newsletter/subscribe',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email: email.trim() }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || 'Subscription failed. Please try again.'
        );
      }

      setMessage(data.message || 'Thank you for subscribing to FLOW LUXE!');
      setEmail('');
    } catch (error) {
      setMessage(error.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full bg-violet-50">
      <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8 lg:px-12">
        <div className="flex flex-col rounded-bl-4xl border border-pink-200 p-5">
          <h1 className="mb-4 font-bold md:text-[40px]">
            Subscribe To Our Newsletter To Stay In The Flow
          </h1>

          <p>
            Be the first to discover our new arrivals,
            <span className="text-pink-500">
              our exclusive offers, styling inspiration,
            </span>{' '}
            and everything new at FLOW LUXE
          </p>

          <form onSubmit={handleSubscribe}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Your Email"
              required
              className="my-4 w-full rounded-2xl border border-white/80 bg-violet-50 p-2 shadow-[inset_2px_2px_5px_#d9c5cc,inset_-2px_-2px_5px_#ffffff] transition-all duration-300 hover:-translate-y-1"
            />

            <button
              type="submit"
              disabled={isLoading}
              className="my-4 w-30 rounded-2xl border border-white/80 bg-violet-50 p-2 shadow-[inset_2px_2px_5px_#d9c5cc,inset_-2px_-2px_5px_#ffffff] transition-all duration-300 hover:-translate-y-1 disabled:opacity-50"
            >
              {isLoading ? 'Joining...' : 'Join Us'}
            </button>
          </form>

          {message && (
            <p className="text-sm text-pink-600" role="status">
              {message}
            </p>
          )}

          <p className="py-4">
            This section is completely optional. Subscribe with your email to
            receive updates about our new arrivals, exclusive offers, discount
            sales, restocks, and other exciting FLOW LUXE updates so you never
            miss a great deal.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Newsletter;
