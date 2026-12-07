
import Link from "next/link";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 space-y-5 p-6 text-zinc-900">
      <Link className="text-sm underline" href="/">
        ← Dashboard
      </Link>

      <h1 className="text-3xl font-bold">Privacy</h1>

      <p>
        This site is operated by Team NOVA 4821 (Parneet Kaur,
        Sehaj and Heer) as a CPSY300 student project at SAIT.
        If operated as a commercial business in Alberta,
        Alberta&apos;s Personal Information Protection Act
        (PIPA) would generally govern personal information
        handled within Alberta, while Canada&apos;s Personal
        Information Protection and Electronic Documents Act
        (PIPEDA) would generally apply to personal information
        transferred across provincial or international borders
        during commercial activities.
      </p>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">
          What we collect
        </h2>
        <p>
          When you sign in with GitHub and submit a review,
          we collect your GitHub username, recipe ID, recipe
          name, diet category, rating from one to five,
          review comment of up to 500 characters, creation
          timestamp and Service Bus message ID.
          We also store AI-generated sentiment classifications,
          confidence scores and extracted key phrases when
          available.
        </p>
        <p>
          Application logs record the message ID, recipe ID,
          rating, GitHub username, sentiment, number of
          extracted key phrases and message delivery count.
          Error information may also be logged for troubleshooting.
          Azure Container Apps authentication uses a session
          cookie in your browser to maintain your sign-in.
          Our application does not directly collect your
          GitHub password or email address.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">
          Why we collect it
        </h2>
        <p>
          Your GitHub username identifies the author of a
          review. Recipe information associates the review
          with the correct recipe. Ratings and comments
          allow visitors to share feedback. Timestamps
          establish when reviews were submitted, and message
          IDs help prevent duplicate processing of redelivered
          messages.
        </p>
        <p>
          Sentiment classifications, confidence scores and
          key phrases help summarize review feedback.
          Application logs support monitoring, troubleshooting
          and reliable message processing. The authentication
          cookie maintains your signed-in session.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">
          Who sees it, and where it is stored
        </h2>
        <p>
          Reviews are publicly visible on the dashboard,
          including GitHub usernames, recipe information,
          ratings, comments, sentiment classifications and
          extracted key phrases. Visitors should avoid
          including sensitive personal information in comments.
        </p>
        <p>
          Reviews are temporarily processed through Azure
          Service Bus and stored in Microsoft Azure Cosmos DB
          in the West US 2 region, United States. Therefore,
          personal information associated with reviews is
          transferred outside Canada and may be subject to
          United States laws.
        </p>
        <p>
          Non-empty review comments are sent to Microsoft
          Azure AI Language in Canada Central for sentiment
          analysis and key phrase extraction. Our application
          does not intentionally include your GitHub username
          in the AI analysis request.
        </p>
        <p>
          GitHub and Azure Container Apps handle authentication.
          Application logs are collected through Application
          Insights and stored in its connected default Log
          Analytics workspace in Canada Central. Authorized
          project administrators can access these logs.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">
          How long we keep it
        </h2>
        <p>
          Reviews are intended to be retained until the
          student project is torn down, unless deleted
          earlier following a valid request. The Cosmos DB
          review database will be removed during project
          teardown.
        </p>
        <p>
          Application trace logs containing GitHub usernames
          have a configured retention period of 90 days.
          These logs may remain after the project resources
          are deleted because the connected Log Analytics
          workspace is outside the project resource group.
          Authentication cookies are managed by Azure
          authentication and are subject to session expiration
          and sign-out behavior.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">
          Your choices
        </h2>
        <p>
          You can browse recipes without signing in.
          GitHub sign-in is required only to submit reviews.
          You can sign out using the sign-out link on the
          review page.
        </p>
        <p>
          You can view your published reviews on the dashboard
          when displayed. To request access to, correction of,
          or deletion of your stored reviews, contact our
          privacy representative. The team will verify your
          identity before handling your request. There is
          currently no self-service review deletion feature.
          Related application logs may remain until their
          configured retention period expires.
        </p>
        <p>
          Privacy contact: Parneet Kaur
          <br />
          Email:{" "}
          <a
            className="underline"
            href="mailto:parneet.kaur2@edu.sait.ca"
          >
            parneet.kaur2@edu.sait.ca
          </a>
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">
          If something goes wrong
        </h2>
        <p>
          If personal information is lost, exposed or accessed
          without authorization, our team will promptly contain
          the incident, secure affected resources, investigate
          the cause, document the breach and notify the course
          instructor.
        </p>
        <p>
          If applicable privacy laws require notification,
          we would notify the Office of the Information and
          Privacy Commissioner of Alberta without unreasonable
          delay under PIPA, and the Office of the Privacy
          Commissioner of Canada as soon as feasible under
          PIPEDA, where the breach creates a real risk of
          significant harm.
        </p>
        <p>
          Affected individuals would also be notified as
          required by applicable law, with information about
          the incident and steps they can take to reduce harm.
          The team would review its security controls to
          prevent similar incidents.
        </p>
      </section>
    </main>
  );
}
