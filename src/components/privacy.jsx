const Privacy = () => {
  const sections = [
    {
      title: '1. Information We Collect',
      content: (
        <>
          <p>
            When you use FLOW LUXE, we may collect the following information:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              Personal details such as your name, email address and phone
              number.
            </li>
            <li>
              Account information needed to create and manage your customer
              account.
            </li>
            <li>Delivery information, including your delivery address.</li>
            <li>
              Order details, purchased products, quantities and transaction
              references.
            </li>
            <li>
              Email addresses submitted through our newsletter subscription
              form.
            </li>
            <li>
              Information you voluntarily provide when contacting our customer
              support.
            </li>
          </ul>
        </>
      ),
    },
    {
      title: '2. How We Use Your Information',
      content: (
        <>
          <p>
            We use the information collected for legitimate business purposes,
            including:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>Creating and managing customer accounts.</li>
            <li>Processing orders and confirming payments.</li>
            <li>Arranging deliveries and providing order updates.</li>
            <li>Responding to customer enquiries and support requests.</li>
            <li>
              Sending newsletter updates, new arrivals and promotional offers
              where you have subscribed.
            </li>
            <li>
              Improving our website, shopping experience and customer service.
            </li>
            <li>Meeting applicable legal and regulatory obligations.</li>
          </ul>
        </>
      ),
    },
    {
      title: '3. Payment Information',
      content: (
        <p>
          Payments made through our website are processed by Paystack, our
          third-party payment service provider. Your payment information is
          handled through Paystack's payment systems. FLOW LUXE receives
          relevant transaction information, such as payment references and
          payment status, to manage and confirm your orders. We do not ask you
          to send your card PIN or online banking password to us.
        </p>
      ),
    },
    {
      title: '4. Sharing Your Information',
      content: (
        <>
          <p>
            We do not sell your personal information. We may share relevant
            information with trusted service providers when necessary to operate
            our store, including:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              Payment providers, including Paystack, to process transactions.
            </li>
            <li>Delivery and logistics providers to fulfil orders.</li>
            <li>
              Technology and hosting providers that support our website and
              services.
            </li>
            <li>Relevant authorities where disclosure is required by law.</li>
          </ul>
          <p className="mt-3">
            We expect service providers handling personal information on our
            behalf to use it only for authorised purposes and to apply
            appropriate safeguards.
          </p>
        </>
      ),
    },
    {
      title: '5. Cookies and Browser Storage',
      content: (
        <p>
          Our website may use browser storage and similar technologies to
          support essential shopping features, such as maintaining your shopping
          cart, wishlist and account session. You can manage or clear browser
          storage through your browser settings. Clearing it may affect some
          website features.
        </p>
      ),
    },
    {
      title: '6. How We Protect Your Information',
      content: (
        <p>
          We take reasonable technical and organisational measures to protect
          personal information against unauthorised access, loss, misuse,
          alteration or disclosure. However, no website or electronic
          transmission can be guaranteed to be completely secure. We encourage
          you to protect your account credentials and avoid sharing your
          password with anyone.
        </p>
      ),
    },
    {
      title: '7. How Long We Keep Your Information',
      content: (
        <p>
          We retain personal information only for as long as reasonably
          necessary for the purposes described in this policy, including
          managing accounts, fulfilling orders, resolving disputes, maintaining
          business records and meeting legal obligations. The applicable
          retention period depends on the type of information and the reason it
          was collected. Where information is no longer required and there is no
          lawful reason to retain it, we will take appropriate steps to delete
          or anonymise it.
        </p>
      ),
    },
    {
      title: '8. Your Privacy Rights',
      content: (
        <>
          <p>Subject to applicable law, you may have the right to:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              Request access to the personal information we hold about you.
            </li>
            <li>Request correction of inaccurate or incomplete information.</li>
            <li>
              Request deletion of your personal information where legally
              permitted.
            </li>
            <li>
              Request restriction of or object to certain processing activities.
            </li>
            <li>Withdraw consent where processing is based on your consent.</li>
            <li>
              Request a copy of your information in an appropriate electronic
              format where applicable.
            </li>
            <li>
              Lodge a complaint with the Nigeria Data Protection Commission.
            </li>
          </ul>
          <p className="mt-3">
            To exercise your rights, contact us using the details below. We may
            need to verify your identity before responding. Some information may
            need to be retained where required by law.
          </p>
        </>
      ),
    },
    {
      title: '9. Newsletter and Marketing',
      content: (
        <p>
          If you subscribe to our newsletter, we use your email address to send
          FLOW LUXE updates, product announcements and promotional information.
          You can withdraw your subscription or opt out of marketing emails at
          any time by using an unsubscribe option where provided or contacting
          us directly. Unsubscribing does not affect essential messages about
          orders or transactions.
        </p>
      ),
    },
    {
      title: '10. Third-Party Websites',
      content: (
        <p>
          Our website may contain links to third-party websites or services.
          Those websites operate under their own privacy policies and practices.
          We encourage you to review their policies before providing personal
          information. FLOW LUXE is not responsible for the privacy practices of
          independent third-party websites.
        </p>
      ),
    },
    {
      title: '11. Children’s Privacy',
      content: (
        <p>
          Our website is intended for individuals who can legally make purchases
          and create accounts under applicable law. We do not knowingly collect
          personal information from children in violation of applicable data
          protection requirements. If you believe a child has provided personal
          information improperly, please contact us.
        </p>
      ),
    },
    {
      title: '12. Changes to This Policy',
      content: (
        <p>
          We may update this Privacy Policy from time to time to reflect changes
          in our services, business practices or legal requirements. Any updated
          version will be published on this page with a revised effective date.
        </p>
      ),
    },
    {
      title: '13. Contact Us',
      content: (
        <>
          <p>
            If you have questions about this Privacy Policy, want to exercise
            your privacy rights or have a concern about how your information is
            handled, please contact FLOW LUXE:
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
              <strong>Business location:</strong> Ibadan, Nigeria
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
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-gray-500">
            Effective Date: 3rd December 2026
          </p>
          <p className="mx-auto mt-5 max-w-3xl leading-7 text-gray-600">
            Your privacy matters to us. This policy explains how FLOW LUXE
            collects, uses, stores and protects your personal information when
            you visit our website or shop with us.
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

export default Privacy;
