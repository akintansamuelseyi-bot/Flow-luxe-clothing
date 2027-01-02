const Refund = () => {
  const sections = [
    {
      title: '1. Our Commitment',
      content: [
        'At FlowLuxe, customer satisfaction matters to us. We want you to feel confident shopping with our brand. If something goes wrong with your order, we will work with you to find a fair and reasonable solution.',
        'This policy explains how returns, exchanges, cancellations and refunds are handled. It does not remove or limit any consumer rights provided by applicable Nigerian law.',
      ],
    },
    {
      title: '2. Change-of-Mind Returns',
      content: [
        'If you change your mind after receiving an order, FlowLuxe offers a voluntary return period of twenty-four (24) hours from the date and time of delivery.',
        'To qualify for a change-of-mind return, the item must:',
      ],
      bullets: [
        'Be unworn, unwashed and unused.',
        'Be in its original condition, without stains, perfume, makeup marks or damage.',
        'Have its original tags and labels attached.',
        'Be returned with its original packaging where reasonably available.',
      ],
      footer:
        'Change-of-mind returns are subject to inspection and approval. Customers are responsible for reasonable return delivery costs for these voluntary returns. This section does not apply to returns or remedies required by law.',
    },
    {
      title: '3. Damaged, Defective or Incorrect Items',
      content: [
        'Please contact us if your order arrives damaged, defective, incomplete or different from what you ordered.',
        'Where an item is defective, unsafe, or does not meet the applicable quality or description requirements, you may be entitled to a repair, replacement or refund under Nigerian consumer-protection law.',
        'For qualifying defective goods, statutory return rights may apply for up to three months after delivery. The applicable remedy will depend on the circumstances and the law.',
        'Where FlowLuxe is responsible for the problem, we will cover reasonable return or collection costs. We will not charge you a return fee for a valid claim of this kind.',
        'Please contact us as soon as reasonably possible and include your order number, a description of the issue and photographs where available. We will review your report and explain the next steps.',
      ],
    },
    {
      title: '4. Wrong Size or Fit',
      content: [
        'We encourage customers to check the product descriptions and available size guides before placing an order.',
        'If we send a size different from the one you ordered, contact us so we can arrange an appropriate solution at no additional return cost to you.',
        'If you selected the correct item and size but later decide that the fit is not right, you may request a change-of-mind return under the twenty-four-hour voluntary return conditions, subject to applicable law.',
      ],
    },
    {
      title: '5. Items That Cannot Be Returned Under the Voluntary Policy',
      content: [
        'For change-of-mind returns, we may decline an item that has been:',
      ],
      bullets: [
        'Worn, washed, used or altered.',
        'Damaged after delivery through misuse or improper care.',
        'Returned with missing tags or labels, where their removal affects the item’s condition.',
        'Returned outside the voluntary twenty-four-hour period without another applicable legal basis.',
      ],
      footer:
        'These conditions do not prevent a customer from exercising a valid statutory right concerning defective, unsafe or non-conforming goods.',
    },
    {
      title: '6. Order Cancellations',
      content: [
        'If you wish to cancel an order, contact us as soon as possible before it is dispatched.',
        'We will make reasonable efforts to stop an order that has not yet been dispatched. Once an order has been dispatched, you may need to follow the applicable return procedure.',
        'Any cancellation charge, where legally permitted, will be reasonable and communicated in advance. Your statutory cancellation and refund rights remain unaffected.',
      ],
    },
    {
      title: '7. Exchanges',
      content: [
        'Exchanges may be arranged where the requested replacement item or size is available.',
        'If an exchange is unavailable, we will discuss an appropriate alternative, which may include a refund where required by law or agreed with the customer.',
        'Where the exchange is needed because FlowLuxe supplied an incorrect or qualifying defective item, we will cover reasonable return and replacement delivery costs.',
      ],
    },
    {
      title: '8. Refund Processing',
      content: [
        'Approved refunds will normally be made through the original payment method where possible.',
        'Once a return has been received and assessed, we aim to initiate an approved refund within five to ten business days. The time it takes for the money to appear in your account may depend on your bank or payment provider.',
        'Where a refund is required by law, we will process it in accordance with the applicable legal requirements.',
        'We will communicate with you if additional information or verification is needed.',
      ],
    },
    {
      title: '9. Delivery and Return Costs',
      content: [
        'For voluntary change-of-mind returns, customers are responsible for reasonable return delivery costs.',
        'Where an item is defective, incorrect or otherwise qualifies for a remedy under applicable consumer-protection law, FlowLuxe will bear the reasonable costs of returning or collecting the item.',
        'Any delivery-fee refund will be handled according to the circumstances of the order and applicable law.',
      ],
    },
    {
      title: '10. How to Request a Return or Refund',
      content: [
        'To begin a return, exchange or refund request, contact our customer support team with the following information:',
      ],
      bullets: [
        'Your full name.',
        'Your order number.',
        'The email address or phone number used at checkout.',
        'The item you wish to return.',
        'The reason for your request.',
        'Photographs or other supporting information, where relevant.',
      ],
      footer:
        'Please do not send an item back before contacting us for return instructions. We will guide you through the process.',
    },
    {
      title: '11. Contact FlowLuxe',
      content: [
        'For questions about returns, exchanges or refunds, please contact us:',
        'Email: flowluxefashion@gmail.com',
        'Phone / WhatsApp: 09075000818',
        'Location: Ibadan, Nigeria',
        'We aim to respond to customer enquiries as promptly as possible.',
      ],
    },
    {
      title: '12. Policy Updates',
      content: [
        'FlowLuxe may update this policy from time to time to reflect changes in our services, business practices or applicable law. The latest version will be published on our website.',
        'Any policy update will not remove rights that customers already have under applicable law.',
      ],
    },
  ];

  return (
    <>
      <main className="min-h-screen bg-violet-50 px-4 py-12 text-gray-700 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <header className="mb-10 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-pink-500">
              FLOW-LUXE CUSTOMER CARE
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Refund & Returns Policy
            </h1>

            <p className="mt-4 text-sm text-gray-500">
              Effective Date: December 3, 2027
            </p>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600">
              Your satisfaction matters to us. Here is how we handle returns,
              exchanges, cancellations and refunds at FlowLuxe.
            </p>
          </header>

          <div className="space-y-6 rounded-2xl border border-pink-100 bg-white p-5 shadow-sm sm:p-8">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="mb-3 text-lg font-semibold text-gray-900">
                  {section.title}
                </h2>

                <div className="space-y-3 text-sm leading-7 text-gray-600 sm:text-base">
                  {section.content.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>{paragraph}</p>
                  ))}

                  {section.bullets && (
                    <ul className="list-disc space-y-2 pl-6">
                      {section.bullets.map((item, itemIndex) => (
                        <li key={itemIndex}>{item}</li>
                      ))}
                    </ul>
                  )}

                  {section.footer && <p>{section.footer}</p>}
                </div>
              </section>
            ))}
          </div>

          <p className="mt-8 text-center text-xs leading-6 text-gray-500">
            FlowLuxe is committed to fair customer service and compliance with
            applicable consumer-protection laws in Nigeria.
          </p>
        </div>
      </main>
    </>
  );
};

export default Refund;
