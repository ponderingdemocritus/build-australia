import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  component: Privacy,
});

function Privacy() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground">
            Society for the Enhancement of Australian Prosperity Inc. (Build
            Australia)
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Effective date: 1 December 2025
          </p>
        </header>

        <div className="space-y-8 text-base leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold mb-4">Who we are</h2>
            <p className="mb-4">
              Build Australia (ABN) collects and uses personal information in
              Australia.
            </p>
            <p className="mb-4">
              This policy explains how we handle your personal information when
              you use our website, sign up to our mailing list, attend our
              events or otherwise interact with us.
            </p>
            <p>
              Contact:{" "}
              <a
                href="mailto:privacy@buildaustralia.com"
                className="text-primary hover:underline"
              >
                privacy@buildaustralia.com
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              What information we collect
            </h2>
            <p className="mb-4">
              We may collect: Name, Email address, State or territory of
              residence, Profession, role or industry, Organisation or employer,
              Any information you choose to include in forms or surveys,
              Interaction and preference data (for example, which emails you
              open or links you click).
            </p>
            <p>
              We may also collect basic technical data when you use our website,
              such as: IP address, Browser type and device information, Pages
              visited and time spent on the site, Cookies or similar tracking
              data (where enabled)
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              How we collect your information
            </h2>
            <p className="mb-4">We collect personal information:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1">
              <li>When you subscribe to a mailing list or fill in a form</li>
              <li>When you register for or attend an event</li>
              <li>
                When you contact us by email, social media or other channels
              </li>
              <li>When you complete a survey, poll or feedback form</li>
              <li>Through our website analytics and email marketing tools</li>
            </ul>
            <p className="mb-4">
              We collect information directly from you wherever reasonable. We
              may also collect information from:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Publicly available sources (for example, your LinkedIn profile,
                company websites)
              </li>
              <li>
                Third party tools we use for events, forms or email marketing
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              Why we collect and use your information
            </h2>
            <p className="mb-4">We use your personal information to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Send newsletters, updates and event invitations</li>
              <li>Provide information you request from us</li>
              <li>Manage event registrations and attendance</li>
              <li>
                Tailor content and communications to your role, state or
                interests
              </li>
              <li>Improve our website, content and services</li>
              <li>Maintain our contact lists and CRM</li>
              <li>Comply with legal obligations and manage risk</li>
            </ul>
            <p className="mt-4">
              We only collect information that we reasonably need for these
              purposes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              Direct marketing and your choices
            </h2>
            <p className="mb-4">
              We may use your email, name, state and profession to send:
              Newsletters and articles, Event invitations, Research requests,
              surveys or feedback forms, Updates about our services or
              activities
            </p>
            <p className="mb-4">
              You can opt out at any time by clicking the "unsubscribe" link in
              any marketing email or emailing us at{" "}
              <a
                href="mailto:privacy@buildaustralia.com"
                className="text-primary hover:underline"
              >
                privacy@buildaustralia.com
              </a>{" "}
              asking to be removed from our lists.
            </p>
            <p>
              If you opt out, we may still contact you about non-marketing
              matters (for example, event logistics for something you have
              already registered for).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              When we share your information
            </h2>
            <p className="mb-4">
              We may disclose your personal information to:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-1">
              <li>
                Service providers who help us run our business, such as Email
                marketing platforms, Event registration platforms, Website
                hosting and analytics providers, CRM and database providers
              </li>
              <li>
                Professional advisers (for example, legal or accounting
                advisers)
              </li>
              <li>
                Regulators, government bodies or law enforcement where required
                by law
              </li>
              <li>
                Another organisation if we restructure, merge or transfer parts
                of our business
              </li>
            </ul>
            <p>We do not sell your personal information.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Overseas disclosure</h2>
            <p className="mb-4">
              Some of our service providers may store or access personal
              information outside Australia.
            </p>
            <p>
              Where we disclose information overseas, we take reasonable steps
              to ensure those providers handle your information in a way that is
              consistent with this policy and, where applicable, the Australian
              Privacy Principles.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              How we store and protect your information
            </h2>
            <p className="mb-4">
              We store personal information in electronic systems managed by us
              or by our service providers.
            </p>
            <p className="mb-4">
              We take reasonable steps to protect personal information from:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-1">
              <li>Misuse and interference</li>
              <li>Loss</li>
              <li>Unauthorised access, modification or disclosure</li>
            </ul>
            <p className="mb-4">Measures may include:</p>
            <ul className="list-disc pl-6 mb-4 space-y-1">
              <li>Access controls based on role and need-to-know</li>
              <li>Password and authentication requirements</li>
              <li>
                Encryption in transit or at rest (where available in the tools
                we use)
              </li>
              <li>Regular review of access to systems and tools</li>
            </ul>
            <p>
              When we no longer need personal information for our purposes, and
              we are not required by law to keep it, we will take reasonable
              steps to destroy or de-identify it.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              Accessing and correcting your information
            </h2>
            <p className="mb-4">
              You can request access to the personal information we hold about
              you, or ask us to correct it if it is inaccurate, out of date or
              incomplete.
            </p>
            <p className="mb-4">
              To do this, contact us at{" "}
              <a
                href="mailto:privacy@buildaustralia.com"
                className="text-primary hover:underline"
              >
                privacy@buildaustralia.com
              </a>{" "}
              and tell us what information you are seeking access to, or explain
              what needs to be corrected and why.
            </p>
            <p>
              We may need to verify your identity before providing access or
              making changes. If we cannot provide access, we will explain why,
              where we are able to do so.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Cookies and analytics</h2>
            <p className="mb-4">
              Our website and emails may use cookies, tracking pixels or similar
              technologies to:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-1">
              <li>Help the site function properly</li>
              <li>Measure and improve performance</li>
              <li>
                Understand which content is viewed and how people engage with it
              </li>
            </ul>
            <p>
              You can change your browser settings to refuse cookies or alert
              you when cookies are being used. Some parts of the site may not
              work as intended if cookies are disabled.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Third-party links</h2>
            <p>
              Our website, emails or events may include links to third-party
              sites or services. Their privacy practices are their own. We
              encourage you to read the privacy policies of any sites or
              services you visit.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              Changes to this policy
            </h2>
            <p>
              We may update this policy from time to time. The latest version
              will be posted on buildaustralia.com/privacy with the effective
              date at the top. Your continued use of our website or services, or
              continued interaction with us, after any update will be treated as
              acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              How to contact us or make a complaint
            </h2>
            <p className="mb-4">
              If you have any questions, or if you wish to make a complaint
              about how we have handled your personal information, contact:
            </p>
            <p className="mb-4">
              Email:{" "}
              <a
                href="mailto:privacy@buildaustralia.com"
                className="text-primary hover:underline"
              >
                privacy@buildaustralia.com
              </a>
            </p>
            <p className="mb-4">
              Please include your name, contact details and a description of
              your concern.
            </p>
            <p>
              We will respond to complaints in a reasonable period of time and
              aim to resolve them directly. If you are not satisfied with our
              response, you may contact the Office of the Australian Information
              Commissioner (OAIC).
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
