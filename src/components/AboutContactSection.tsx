import { Check, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { ABOUT_VALUES, SHIPPING_FAQS } from '../data/verlyCatalog';

export function AboutContactSection() {
  const [openFaq, setOpenFaq] = useState<string>(SHIPPING_FAQS[0].id);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Product guidance');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 8) {
      setError('Please include a short message.');
      return;
    }
    setError('');
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <>
      {/* About Section */}
      <section
        id="about"
        className="py-20 sm:py-24 bg-[#FCFAF8] border-t-2 border-[#0A0A0A]"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold text-[#6B3F26]">Our Story</p>
              <h2
                style={{ fontFamily: 'var(--font-heading)' }}
                className="text-3xl sm:text-4xl text-[#0A0A0A] leading-[1.08]"
              >
                Skincare without the confusion
              </h2>
              <p className="text-sm leading-relaxed text-[#0A0A0A]/80">
                VERLY began with a simple frustration: skincare shelves full of promises,
                but nothing that just works. We make small, focused formulas — facewashes
                and soaps that take on the three problems people actually complain about:
                acne, tan and body odour.
              </p>
              <p className="text-sm leading-relaxed text-[#6E4F26]">
                Five products and no distractions. Each one does one job well, built for
                Indian skin and Indian weather — morning, night, after the gym, before
                work.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {ABOUT_VALUES.map((val) => (
                <div
                  key={val.title}
                  className="p-6 bg-[#FAF5EE] border-2 border-[#0A0A0A] rounded-2xl"
                >
                  <h3 className="text-base font-bold text-[#0A0A0A]">{val.title}</h3>
                  <p className="text-sm text-[#6E4F26] leading-relaxed mt-2">{val.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Shipping FAQs */}
      <section
        id="contact"
        className="py-20 sm:py-24 bg-[#FAF5EE] border-t-2 border-[#0A0A0A]"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Shipping FAQ Accordion */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#6B3F26] mb-1.5">
                Shipping across India
              </p>
              <h2
                style={{ fontFamily: 'var(--font-heading)' }}
                className="text-3xl sm:text-4xl text-[#0A0A0A]"
              >
                We&apos;re here to help
              </h2>
              <p className="text-sm text-[#6E4F26] mt-2">
                Everything you need to know about orders, delivery, and choosing your
                VERLY wash or bar.
              </p>
            </div>

            <div className="divide-y-2 divide-[#0A0A0A] border-y-2 border-[#0A0A0A]">
              {SHIPPING_FAQS.map((faq) => {
                const isOpen = openFaq === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? '' : faq.id)}
                      aria-expanded={isOpen}
                      className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-bold text-[#0A0A0A]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-[#0A0A0A] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-4 text-sm leading-relaxed text-[#6E4F26] max-w-xl">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Working Contact Form */}
          <div className="lg:col-span-5 p-6 sm:p-8 bg-[#FCFAF8] border-2 border-[#0A0A0A] rounded-2xl">
            <h3
              style={{ fontFamily: 'var(--font-heading)' }}
              className="text-xl text-[#0A0A0A]"
            >
              Send us a message
            </h3>
            <p className="text-xs text-[#6E4F26] mt-1 mb-5">
              Most queries get a reply within one business day.
            </p>

            {submitted ? (
              <div className="p-4 bg-[#6B6426]/12 border-2 border-[#6B6426] rounded-xl space-y-2">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0A0A0A]">
                  <Check className="w-4 h-4 text-[#6B6426]" />
                  <span>Message received</span>
                </div>
                <p className="text-xs text-[#0A0A0A]/80 leading-relaxed">
                  Thanks for reaching out — we&apos;ve got your message and will reply by
                  email.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-semibold text-[#6B3F26] underline cursor-pointer pt-1"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0A0A0A] mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-3 py-2.5 text-sm bg-[#FAF5EE] border-2 border-[#E5D4BA] focus:border-[#0A0A0A] rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0A0A0A] mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3 py-2.5 text-sm bg-[#FAF5EE] border-2 border-[#E5D4BA] focus:border-[#0A0A0A] rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0A0A0A] mb-1">
                    How can we help?
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm bg-[#FAF5EE] border-2 border-[#E5D4BA] focus:border-[#0A0A0A] rounded-md cursor-pointer"
                  >
                    <option>Product guidance</option>
                    <option>Orders &amp; delivery</option>
                    <option>Business &amp; bulk enquiries</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0A0A0A] mb-1">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your skin concern or order question..."
                    className="w-full px-3 py-2.5 text-sm bg-[#FAF5EE] border-2 border-[#E5D4BA] focus:border-[#0A0A0A] rounded-md resize-none"
                  />
                </div>
                {error && <p className="text-xs text-red-700">{error}</p>}
                <button
                  type="submit"
                  className="w-full py-2.5 text-sm font-semibold bg-[#0A0A0A] text-[#FAF5EE] hover:bg-[#6B3F26] transition-colors rounded-md cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
