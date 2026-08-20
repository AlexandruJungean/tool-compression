import type { Metadata } from "next";
import {
  LegalArticle,
  LegalDocument,
  LegalLink,
  LegalList,
  LegalTable,
  LegalTranslation,
} from "@/components/legal/LegalDocument";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "File Compression does not set first-party cookies or analytics storage. This policy explains what that means.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <LegalDocument
      path="/cookies"
      title="Cookie Policy"
      description="This policy explains cookies and similar technologies for File Compression under GDPR and Romanian Law no. 506/2004."
    >
      <div lang="en" className="space-y-10">
        <LegalArticle id="en-who" title="1. Who we are">
          <p>
            This Cookie Policy is issued by {LEGAL.operatorLegalName} ({LEGAL.operatorPublicName})
            for {LEGAL.productName} at <LegalLink href={LEGAL.serviceUrl}>{LEGAL.serviceUrl}</LegalLink>.
            Contact: <LegalLink href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</LegalLink>.
          </p>
        </LegalArticle>

        <LegalArticle id="en-scope" title="2. What this policy covers">
          <p>
            It covers cookies, pixel tags, localStorage, sessionStorage, IndexedDB, and similar
            storage used by this Service. It should be read with the{" "}
            <LegalLink href="/privacy">Privacy Policy</LegalLink>.
          </p>
          <p>
            Law no. 506/2004 on the processing of personal data and the protection of privacy in
            the electronic communications sector, read with GDPR, requires clear information and,
            for non-essential cookies, prior consent. Essential cookies needed to deliver a service
            you requested may be used without consent if you are informed.
          </p>
        </LegalArticle>

        <LegalArticle id="en-what" title="3. What a cookie is">
          <p>
            A cookie is a small text file that a site asks your browser to store. Cookies can be
            first-party (set by the site you visit) or third-party (set by another domain). They
            can be session cookies or persistent cookies. Similar technologies can store an
            identifier without using the cookie jar.
          </p>
        </LegalArticle>

        <LegalArticle id="en-sets" title="4. Cookies this Service sets">
          <LegalTable
            caption="Cookie inventory for File Compression application code"
            headers={["Name", "Type", "Purpose", "Duration", "Consent"]}
            rows={[
              [
                "None",
                "—",
                "The published application does not call document.cookie and does not set a first-party cookie.",
                "—",
                "Not applicable",
              ],
            ]}
          />
          <p>
            There are no advertising cookies, no analytics cookies, no A/B-testing cookies, no
            social-media cookies, and no preference cookies. The compressor keeps quality and
            dimension choices in memory for the current page only.
          </p>
        </LegalArticle>

        <LegalArticle id="en-similar" title="5. Similar technologies">
          <LegalTable
            caption="Storage and similar technologies in application code"
            headers={["Technology", "Used by this Service?", "Detail"]}
            rows={[
              ["localStorage", "No", "Not written by the compressor or the legal pages."],
              ["sessionStorage", "No", "Not written by the compressor or the legal pages."],
              ["IndexedDB", "No", "Not used."],
              ["Service worker cache", "No", "The Service does not register a service worker."],
              [
                "Object URLs (blob:)",
                "Yes, local only",
                "Created in this browser for preview and download. They are not cookies and are not sent to a server. They are revoked when the page releases them.",
              ],
              [
                "Web Workers",
                "Yes, same-origin",
                "Bundled workers run decode/encode locally. They do not phone home.",
              ],
            ]}
          />
        </LegalArticle>

        <LegalArticle id="en-hosting" title="6. Hosting, caching, and TLS">
          <p>
            When you load a page, your browser requests HTML, CSS, JavaScript, fonts, and images
            from {LEGAL.hostName}. That request creates connection data (see the Privacy Policy).
            The browser may also keep a HTTP cache of those static files. Caching is not a cookie
            and is controlled by your browser.
          </p>
          <p>
            We do not set application cookies. We cannot promise that every component of a global
            CDN will never attach a strictly technical cookie for load balancing or security
            outside our application code. If we learn that a non-essential cookie is set on this
            origin, we will update this inventory and, if required, ask for consent before it is
            used.
          </p>
        </LegalArticle>

        <LegalArticle id="en-banner" title="7. Why there is no consent banner">
          <p>
            A banner or a “Accept cookies” wall is required when non-essential cookies or similar
            identifiers are used. This Service does not use those identifiers. Showing a banner
            that has nothing to consent to would be misleading.
          </p>
          <p>
            Search Console is verified with a DNS TXT record for the compress subdomain. It does
            not place a tracking cookie through this application.
          </p>
        </LegalArticle>

        <LegalArticle id="en-third" title="8. Third parties">
          <LegalList
            items={[
              `${LEGAL.hostName} delivers the static artifact and processes connection logs.`,
              "Google may crawl public pages as an independent search operator.",
              "If you follow the portfolio link, alexjungean.com is a different site with its own cookies, if any.",
              "If you write to Gmail, Google’s email service applies its own terms.",
            ]}
          />
          <p>We do not allow advertising networks or social plugins on the Service.</p>
        </LegalArticle>

        <LegalArticle id="en-control" title="9. How you can control cookies">
          <p>
            You can delete cookies and site data, block third-party cookies, or use private
            browsing in your browser settings. Blocking cookies will not stop this compressor,
            because it does not depend on cookies. Clearing site data will revoke object URLs and
            discard the current session if you reload.
          </p>
          <p>
            Browser vendors document cookie controls in their own help pages. We do not operate a
            consent-management platform.
          </p>
        </LegalArticle>

        <LegalArticle id="en-changes" title="10. Changes">
          <p>
            The current inventory is this page. If we add a cookie or similar identifier, we will
            update the version and date here before or at the same time as the change, and we will
            obtain consent where the law requires it.
          </p>
        </LegalArticle>

        <LegalArticle id="en-contact" title="11. Contact">
          <p>
            <LegalLink href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</LegalLink> ·{" "}
            <LegalLink href="/privacy">Privacy Policy</LegalLink>
          </p>
        </LegalArticle>
      </div>

      <LegalTranslation title="Politica de cookie-uri">
        <LegalArticle id="ro-who" title="1. Cine suntem">
          <p>
            Această politică este emisă de {LEGAL.operatorLegalName} ({LEGAL.operatorPublicName})
            pentru {LEGAL.productName},{" "}
            <LegalLink href={LEGAL.serviceUrl}>{LEGAL.serviceUrl}</LegalLink>. Contact:{" "}
            <LegalLink href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</LegalLink>.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-scope" title="2. Ce acoperă această politică">
          <p>
            Acoperă cookie-urile, pixelii, localStorage, sessionStorage, IndexedDB și stocări
            similare folosite de acest Serviciu. Se citește împreună cu{" "}
            <LegalLink href="/privacy">Politica de confidențialitate</LegalLink>.
          </p>
          <p>
            Legea nr. 506/2004, coroborată cu GDPR, cere informare clară și, pentru cookie-urile
            neesențiale, consimțământ prealabil. Cookie-urile strict necesare pentru un serviciu
            cerut de tine pot fi folosite fără consimțământ, dacă ești informat.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-what" title="3. Ce este un cookie">
          <p>
            Un cookie este un fișier text mic pe care un site cere browserului să îl stocheze.
            Poate fi first-party sau third-party, de sesiune sau persistent. Tehnologii similare
            pot stoca un identificator fără a folosi cookie-ul clasic.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-sets" title="4. Cookie-urile setate de acest Serviciu">
          <LegalTable
            caption="Inventarul de cookie-uri al codului aplicației"
            headers={["Nume", "Tip", "Scop", "Durată", "Consimțământ"]}
            rows={[
              [
                "Niciunul",
                "—",
                "Aplicația publicată nu apelează document.cookie și nu setează un cookie first-party.",
                "—",
                "Nu este cazul",
              ],
            ]}
          />
          <p>
            Nu există cookie-uri de publicitate, de analitică, de A/B testing, de rețele sociale
            sau de preferințe. Compresorul păstrează calitatea și dimensiunile doar în memoria
            paginii curente.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-similar" title="5. Tehnologii similare">
          <LegalTable
            caption="Stocare și tehnologii similare în codul aplicației"
            headers={["Tehnologie", "Folosită?", "Detaliu"]}
            rows={[
              ["localStorage", "Nu", "Nu este scris de compresor sau de paginile legale."],
              ["sessionStorage", "Nu", "Nu este scris de compresor sau de paginile legale."],
              ["IndexedDB", "Nu", "Nu este folosit."],
              ["Cache service worker", "Nu", "Serviciul nu înregistrează un service worker."],
              [
                "URL-uri obiect (blob:)",
                "Da, doar local",
                "Create în acest browser pentru previzualizare și descărcare. Nu sunt cookie-uri și nu sunt trimise la un server.",
              ],
              [
                "Web Workeri",
                "Da, same-origin",
                "Workerii incluși rulează decode/encode local. Nu trimit date către un server.",
              ],
            ]}
          />
        </LegalArticle>

        <LegalArticle id="ro-hosting" title="6. Hosting, cache și TLS">
          <p>
            Când încarci o pagină, browserul cere HTML, CSS, JavaScript, fonturi și imagini de la{" "}
            {LEGAL.hostName}. Cererea creează date de conexiune. Browserul poate păstra un cache
            HTTP. Cache-ul nu este un cookie.
          </p>
          <p>
            Nu setăm cookie-uri de aplicație. Dacă aflăm că un cookie neesențial este setat pe
            acest origin, actualizăm inventarul și, dacă legea o cere, cerem consimțământul.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-banner" title="7. De ce nu există banner de consimțământ">
          <p>
            Un banner este necesar când se folosesc cookie-uri sau identificatori neesențiali.
            Acest Serviciu nu îi folosește. Un banner fără obiect ar fi înșelător. Search Console
            este verificat printr-un înregistrare DNS TXT, nu printr-un cookie de tracking din
            această aplicație.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-third" title="8. Terți">
          <LegalList
            items={[
              `${LEGAL.hostName} livrează artifactul static și prelucrează jurnale de conexiune.`,
              "Google poate indexa paginile publice ca operator independent de căutare.",
              "Linkul către portofoliu duce pe un alt site.",
              "Dacă scrii pe Gmail, se aplică termenii serviciului de e-mail.",
            ]}
          />
        </LegalArticle>

        <LegalArticle id="ro-control" title="9. Cum controlezi cookie-urile">
          <p>
            Poți șterge cookie-urile și datele site-ului sau poți folosi navigarea privată din
            setările browserului. Blocarea cookie-urilor nu oprește acest compresor, deoarece nu
            depinde de cookie-uri.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-changes" title="10. Modificări">
          <p>
            Inventarul curent este această pagină. Dacă adăugăm un cookie sau un identificator
            similar, actualizăm versiunea și data aici și obținem consimțământul acolo unde legea
            îl cere.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-contact" title="11. Contact">
          <p>
            <LegalLink href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</LegalLink> ·{" "}
            <LegalLink href="/privacy">Politica de confidențialitate</LegalLink>
          </p>
        </LegalArticle>
      </LegalTranslation>
    </LegalDocument>
  );
}
