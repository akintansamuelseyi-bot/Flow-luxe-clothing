const Terms = () => {
  const sections = [
    {
      title: '1. Introduction and Acceptance',
      content: (
        <p>
          Welcome to FLOW LUXE Clothing & Fashion. These Terms & Conditions
          govern your access to and use of our website, products and services.
          By accessing our website, creating an account or placing an order, you
          agree to these terms. If you do not agree, please do not use our
          website or services.
        </p>
      ),
    },
    {
      title: '2. Eligibility and Customer Accounts',
      content: (
        <>
          <p>
            You must have the legal capacity to enter into a purchase agreement
            under applicable law to place an order with FLOW LUXE.
          </p>
          <p className="mt-3">
            When creating an account, you agree to provide accurate and
            up-to-date information and to keep your login credentials
            confidential. You are responsible for activities carried out through
            your account. Please contact us promptly if you suspect unauthorised
            access.
          </p>
        </>
      ),
    },
    {
      title: '3. Products and Descriptions',
      content: (
        <p>
          We make reasonable efforts to display our products, colours,
          descriptions and sizes accurately. However, actual colours may vary
          slightly depending on your device or screen settings. Product
          availability, designs and descriptions may change without prior
          notice. If a product is unavailable after an order is placed, we will
          contact you regarding the available options.
        </p>
      ),
    },
    {
      title: '4. Prices and Payments',
      content: (
        <p>
          All prices displayed on our website are in Nigerian Naira (₦) unless
          otherwise stated. Prices may change without prior notice, but a price
          change will not automatically alter an order that has already been
          confirmed. Payments are processed through our designated payment
          service provider, including Paystack where available. An order is not
          considered paid until the payment provider confirms successful
          payment. Customers should not send payment card details, PINs or
          banking passwords directly to us.
        </p>
      ),
    },
    {
      title: '5. Orders and Order Confirmation',
      content: (
        <p>
          Placing an order is a request to purchase the selected products.
          Orders are subject to product availability, payment verification and
          acceptance by FLOW LUXE. You will receive relevant order information
          through the contact details provided at checkout. We reserve the right
          to decline or cancel an order where there is a genuine reason,
          including suspected fraud, pricing errors, unavailable products or
          payment problems. Where payment has already been received for an order
          we cannot fulfil, we will address the payment in accordance with our
          Refund Policy and applicable law.
        </p>
      ),
    },
    {
      title: '6. Shipping and Delivery',
      content: (
        <p>
          FLOW LUXE arranges delivery using available delivery and logistics
          services. Customers are responsible for providing accurate and
          complete delivery details, including a valid phone number and address.
          Delivery charges, applicable free-shipping offers and available
          delivery arrangements will be communicated during the shopping or
          checkout process. Delivery estimates are not guaranteed unless
          expressly confirmed by us. Delays may occur because of logistics
          issues, weather, public holidays or circumstances outside our
          reasonable control. Customers can use our order-tracking facility
          where available.
        </p>
      ),
    },
    {
      title: '7. Cancellations, Returns and Refunds',
      content: (
        <p>
          Requests to cancel an order, return a product or obtain a refund are
          handled in accordance with our Refund Policy and applicable consumer
          protection laws. Customers should contact us as soon as possible if
          they wish to cancel an order or report an issue with a delivered
          product. Orders that have already been dispatched may have different
          cancellation or return arrangements. Nothing in these terms removes
          any consumer rights that cannot lawfully be excluded.
        </p>
      ),
    },
    {
      title: '8. Promotions and Discounts',
      content: (
        <p>
          Promotional offers, discounts and special campaigns may be subject to
          additional conditions, including eligibility, validity periods,
          product availability and minimum purchase requirements. Unless
          expressly stated, promotions cannot be exchanged for cash or combined
          with other offers. FLOW LUXE may amend or withdraw a promotion where
          reasonably necessary, subject to applicable law and any offer already
          accepted.
        </p>
      ),
    },
    {
      title: '9. Acceptable Website Use',
      content: (
        <>
          <p>You agree not to:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              Use our website for unlawful, fraudulent or deceptive activities.
            </li>
            <li>
              Attempt to gain unauthorised access to our systems or customer
              accounts.
            </li>
            <li>
              Interfere with the security, availability or proper operation of
              the website.
            </li>
            <li>Upload malicious software or harmful content.</li>
            <li>
              Copy, reproduce or exploit website content for commercial purposes
              without permission.
            </li>
            <li>
              Provide false information or misuse our ordering and payment
              systems.
            </li>
          </ul>
        </>
      ),
    },
    {
      title: '10. Intellectual Property',
      content: (
        <p>
          Unless otherwise stated, the FLOW LUXE name, branding, logos, website
          design, written content, photographs and other original materials
          displayed on our website belong to FLOW LUXE or are used with
          permission. They may not be copied, reproduced, distributed or
          commercially exploited without prior written permission from the
          relevant rights holder.
        </p>
      ),
    },
    {
      title: '11. Third-Party Services and Links',
      content: (
        <p>
          Our website may use or link to third-party services, including payment
          providers and delivery providers. These services may operate under
          their own terms and privacy policies. FLOW LUXE does not control
          independent third-party websites and is not responsible for their
          content or practices.
        </p>
      ),
    },
    {
      title: '12. Limitation of Liability',
      content: (
        <p>
          To the extent permitted by applicable law, FLOW LUXE will not be
          responsible for indirect or consequential losses arising from
          circumstances beyond our reasonable control, including temporary
          website interruptions or third-party service disruptions. Nothing in
          these terms excludes or limits liability where such exclusion or
          limitation would be unlawful, including any consumer rights that
          cannot legally be restricted.
        </p>
      ),
    },
    {
      title: '13. Privacy and Personal Information',
      content: (
        <p>
          Your use of our website is also governed by our Privacy Policy, which
          explains how we collect, use and protect your personal information. By
          using our services, you acknowledge that you should review that policy
          before providing personal information.
        </p>
      ),
    },
    {
      title: '14. Changes to These Terms',
      content: (
        <p>
          We may update these Terms & Conditions when our services, business
          operations or legal requirements change. Updated terms will be
          published on this page with a revised effective date. Changes will not
          remove rights that customers have already acquired under applicable
          law.
        </p>
      ),
    },
    {
      title: '15. Governing Law',
      content: (
        <p>
          These Terms & Conditions are governed by the applicable laws of the
          Federal Republic of Nigeria. Any dispute will be handled through the
          appropriate legal or dispute-resolution process available under
          applicable Nigerian law.
        </p>
      ),
    },
    {
      title: '16. Contact FLOW LUXE',
      content: (
        <>
          <p>
            If you have questions about these Terms & Conditions, an order or
            our services, please contact us:
          </p>
          <div className="mt-4 space-y-2">
            <p>
              <strong>Email:</strong>{' '}
              <a
                href="mailto:flowluxefashion@gmail.com"
                className="text-pink-600 hover:underline"
              >
                flowluxefashion@gmail.com
              </a>
            </p>
            <p>
              <strong>Phone:</strong>{' '}
              <a
                href="tel:09075000818"
                className="text-pink-600 hover:underline"
              >
                09075000818
              </a>
            </p>
            <p>
              <strong>Location:</strong> Ibadan, Nigeria
            </p>
          </div>
        </>
      ),
    },
  ];

  return (
    <main className="w-full bg-violet-50">
      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 md:py-16">
        <header className="mb-10 text-center">
          <p className="mb-3 font-semibold uppercase tracking-widest text-pink-500">
            FLOW LUXE Clothing & Fashion
          </p>

          <h1 className="text-3xl font-bold text-gray-800 md:text-4xl">
            Terms & Conditions
          </h1>

          <p className="mt-4 text-sm text-gray-500">
            Effective Date: 3rd December 2026
          </p>

          <p className="mx-auto mt-5 max-w-3xl leading-7 text-gray-600">
            Please read these terms carefully before shopping with FLOW LUXE.
            They explain the conditions that apply when you use our website and
            purchase our products.
          </p>
        </header>

        <div className="rounded-2xl border border-pink-100 bg-white p-6 shadow-sm sm:p-8 md:p-10">
          <div className="space-y-8">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="mb-3 text-lg font-semibold text-gray-800 md:text-xl">
                  {section.title}
                </h2>

                <div className="leading-7 text-gray-600">{section.content}</div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Terms;
