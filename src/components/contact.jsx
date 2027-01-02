import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Send,
  Clock,
  Music2,
  ArrowUpRight,
} from 'lucide-react';

const Contact = () => {
  const contactDetails = [
    {
      icon: Phone,
      title: 'Phone Number',
      value: '09075000818',
      link: 'tel:09075000818',
      description: 'Speak directly with our team',
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      value: 'Chat with FlowLuxe',
      link: 'https://wa.me/2349075000818',
      description: 'We are happy to assist you',
    },
    {
      icon: Music2,
      title: 'TikTok',
      value: '@flow_luxe',
      link: 'https://www.tiktok.com/@flow_luxe',
      description: 'Discover our latest styles',
    },
    {
      icon: Mail,
      title: 'Email Address',
      value: 'flowluxefashion@gmail.com',
      link: 'mailto:flowluxefashion@gmail.com',
      description: 'Send us your enquiries',
    },
    {
      icon: MapPin,
      title: 'Our Location',
      value: 'Ibadan, Nigeria',
      link: null,
      description: 'Proudly based in Nigeria',
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const message = formData.get('message');

    const subject = encodeURIComponent(`New Contact Message from ${name}`);

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:flowluxefashion@gmail.com?subject=${subject}&body=${body}`;

    form.reset();
  };

  return (
    <section className="w-full bg-violet-50 py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* HEADER */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-block rounded-full border border-pink-100 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-pink-500">
            We're Here for You
          </span>

          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Let's Start a <span className="text-pink-500">Conversation.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
            Have a question about an order, a product or need assistance? Get in
            touch with FlowLuxe. We'd love to hear from you.
          </p>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12">
          {/* CONTACT INFORMATION */}
          <div>
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-500">
                Connect With Us
              </p>

              <h2 className="mt-2 text-2xl font-semibold text-gray-900">
                Contact Information
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Choose your preferred way to reach our team.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {contactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="group rounded-2xl border border-pink-100/70 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-pink-50 text-pink-600 transition duration-300 group-hover:bg-pink-100">
                      <Icon size={20} strokeWidth={1.8} />
                    </div>

                    <h3 className="font-semibold text-gray-900">
                      {item.title}
                    </h3>

                    {item.link ? (
                      <a
                        href={item.link}
                        target={
                          item.link.startsWith('https') ? '_blank' : undefined
                        }
                        rel={
                          item.link.startsWith('https')
                            ? 'noopener noreferrer'
                            : undefined
                        }
                        className="mt-2 inline-flex items-center gap-1 break-all text-sm font-medium text-pink-600 transition hover:text-pink-700"
                      >
                        {item.value}
                        {item.link.startsWith('https') && (
                          <ArrowUpRight size={14} />
                        )}
                      </a>
                    ) : (
                      <p className="mt-2 text-sm font-medium text-gray-700">
                        {item.value}
                      </p>
                    )}

                    <p className="mt-2 text-xs leading-5 text-gray-500">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* CUSTOMER SUPPORT */}
            <div className="mt-6 flex items-start gap-4 rounded-2xl border border-pink-100 bg-white p-5 shadow-sm">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-pink-50 text-pink-600">
                <Clock size={21} strokeWidth={1.8} />
              </div>

              <div>
                <h3 className="font-semibold text-gray-900">
                  We're Happy to Help
                </h3>

                <p className="mt-1 text-sm leading-6 text-gray-600">
                  Contact us through WhatsApp or email whenever you need
                  assistance with your shopping experience.
                </p>
              </div>
            </div>
          </div>

          {/* CONTACT FORM */}
          <div className="rounded-3xl border border-pink-100/70 bg-white p-6 shadow-sm sm:p-8 lg:p-9">
            <div className="mb-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-500">
                We'd Love to Hear From You
              </p>

              <h2 className="mt-2 text-2xl font-semibold text-gray-900">
                Send Us a Message
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Complete the form below and tell us how we can assist you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* NAME */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Full Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-pink-400 focus:bg-white focus:ring-2 focus:ring-pink-100"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email address"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-pink-400 focus:bg-white focus:ring-2 focus:ring-pink-100"
                />
              </div>

              {/* PHONE */}
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Phone Number
                  <span className="ml-1 font-normal text-gray-400">
                    (Optional)
                  </span>
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-pink-400 focus:bg-white focus:ring-2 focus:ring-pink-100"
                />
              </div>

              {/* MESSAGE */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Your Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="How can we help you?"
                  required
                  className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-pink-400 focus:bg-white focus:ring-2 focus:ring-pink-100"
                />
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-pink-600 active:scale-[0.99]"
              >
                Send Message
                <Send size={16} />
              </button>

              <p className="text-center text-xs leading-5 text-gray-500">
                Your message will open in your default email application.
              </p>
            </form>
          </div>
        </div>

        {/* BOTTOM MESSAGE */}
        <div className="mt-14 border-t border-pink-100 pt-9 text-center">
          <h2 className="text-xl font-semibold tracking-tight text-gray-900 sm:text-2xl">
            Your Style. Your Confidence. Your FLOW.
          </h2>

          <p className="mt-3 text-sm text-gray-600">
            Thank you for choosing FlowLuxe. We appreciate your support.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
