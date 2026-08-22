import type { Metadata } from "next";
import {
  LegalArticle,
  LegalDocument,
  LegalLink,
  LegalList,
  LegalTranslation,
} from "@/components/legal/LegalDocument";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description:
    "Accessibility status of File Compression, known limits, and how to request an accessible alternative.",
  alternates: { canonical: "/accessibility" },
};

export default function AccessibilityPage() {
  return (
    <LegalDocument
      path="/accessibility"
      title="Accessibility Statement"
      description="This statement describes the accessibility of File Compression, the tests we run, known limits, and how to contact us."
    >
      <div lang="en" className="space-y-10">
        <LegalArticle id="en-commit" title="1. Commitment">
          <p>
            {LEGAL.operatorPublicName} intends {LEGAL.productName} (
            <LegalLink href={LEGAL.serviceUrl}>{LEGAL.serviceUrl}</LegalLink>) to be usable by as
            many people as possible, including people who use keyboards, screen readers, zoom, and
            reduced motion. The target for published routes is Web Content Accessibility Guidelines
            (WCAG) 2.2, Level AA.
          </p>
          <p>
            This statement is prepared with Directive (EU) 2016/2102 as a reference model and with
            the European Accessibility Act (Directive (EU) 2019/882) in mind for consumer digital
            services. The Service is a small, free tool operated by a natural person. We still
            publish this statement because the compressor is a public product.
          </p>
        </LegalArticle>

        <LegalArticle id="en-status" title="2. Conformance status">
          <p>
            <strong className="text-text">Partially conformant.</strong> Automated axe checks with
            tags wcag2a, wcag2aa, and wcag22aa run on the published routes. Chromium and Firefox
            are required release browsers. A keyboard path exists for adding files, opening
            Advanced settings, changing quality, and reaching Download. A skip link is present on
            every page. Focus is visible. Body hint contrast on the tool surface uses the muted
            token #8f8f8f against the lifted surface.
          </p>
          <p>
            We do not claim full WCAG 2.2 AA conformance in every browser, assistive technology, or
            unreleased local change. WebKit capability, privacy, and offline proofs remain an open
            project gate and are not treated as production evidence.
          </p>
        </LegalArticle>

        <LegalArticle id="en-measures" title="3. Measures taken">
          <LegalList
            items={[
              "Semantic HTML for the tool, results list, and legal documents;",
              "one main landmark per page and a skip-to-content link;",
              "text alternatives for the logo and for before/after previews (filename-based);",
              "native file input as the keyboard and mobile source of truth;",
              "per-file errors in text, not colour alone;",
              "prefers-reduced-motion honored for decorative motion;",
              "no third-party widgets that would trap focus or inject inaccessible chrome;",
              "legal documents in English and Romanian on the same URL, with a jump link to the Romanian version.",
            ]}
          />
        </LegalArticle>

        <LegalArticle id="en-compat" title="4. Technical specifications and compatibility">
          <p>
            The Service is a static HTML, CSS, and JavaScript artifact. It is designed for current
            Chromium and Firefox releases. Internet Explorer is not supported. Some encode/decode
            features depend on the browser. If a format capability probe fails, that format stays
            disabled and the page says so in text.
          </p>
        </LegalArticle>

        <LegalArticle id="en-limits" title="5. Known limitations">
          <LegalList
            items={[
              "WebKit is not yet a required release proof, so Safari behaviour may differ.",
              "Compression quality and size depend on the browser encoder; we cannot make every output identical.",
              "Before/after images are visual. The accessible name includes the filename; we do not describe picture content, because we never see it.",
              "Very large images may be rejected by local resource ceilings. The error is per file and in text.",
              "This statement does not cover alexjungean.com or the host’s own control panel.",
            ]}
          />
        </LegalArticle>

        <LegalArticle id="en-feedback" title="6. Feedback and accessible alternatives">
          <p>
            If you find a barrier, write to{" "}
            <LegalLink href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</LegalLink>.
            Include the URL, the browser and assistive technology if you use one, and what you
            could not do. We will answer within a reasonable period and, where we can, describe a
            workaround.
          </p>
          <p>
            Because files never leave your device, we cannot process an image for you as a
            substitute service. We can fix the public interface and explain a local workaround.
          </p>
        </LegalArticle>

        <LegalArticle id="en-enforcement" title="7. Enforcement">
          <p>
            If you are not satisfied with our reply, you may contact {LEGAL.anpcName} (
            <LegalLink href={LEGAL.anpcUrl}>{LEGAL.anpcUrl}</LegalLink>) and, where designated, the
            market-surveillance authority responsible for digital accessibility under the national
            transposition of Directive (EU) 2019/882.
          </p>
        </LegalArticle>

        <LegalArticle id="en-prep" title="8. Preparation of this statement">
          <p>
            Prepared on {LEGAL.effectiveDate}, version {LEGAL.version}, by the operator, based on
            automated axe tests, keyboard review, contrast tokens, and the project’s documented
            interaction and quality rules. It will be reviewed when a published route or a
            material interface change ships.
          </p>
        </LegalArticle>
      </div>

      <LegalTranslation title="Declarație de accesibilitate">
        <LegalArticle id="ro-commit" title="1. Angajament">
          <p>
            {LEGAL.operatorPublicName} intenționează ca {LEGAL.productName} (
            <LegalLink href={LEGAL.serviceUrl}>{LEGAL.serviceUrl}</LegalLink>) să poată fi folosit
            de cât mai multe persoane, inclusiv de cei care folosesc tastatura, cititoare de ecran,
            zoom și mișcare redusă. Ținta pentru rutele publicate este WCAG 2.2, nivelul AA.
          </p>
          <p>
            Declarația folosește ca model Directiva (UE) 2016/2102 și ține seama de European
            Accessibility Act (Directiva (UE) 2019/882). Serviciul este un instrument mic, gratuit,
            operat de o persoană fizică. Publicăm totuși această declarație pentru că produsul este
            public.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-status" title="2. Starea de conformitate">
          <p>
            <strong className="text-text">Parțial conform.</strong> Verificări axe automate cu
            etichetele wcag2a, wcag2aa și wcag22aa rulează pe rutele publicate. Chromium și Firefox
            sunt browsere obligatorii de release. Există un traseu din tastatură pentru adăugarea
            de fișiere, Advanced settings, calitate și Download. Fiecare pagină are skip link.
            Focusul este vizibil.
          </p>
          <p>
            Nu pretindem conformitate WCAG 2.2 AA completă în fiecare browser sau tehnologie
            asistivă. Probele WebKit rămân o poartă deschisă a proiectului.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-measures" title="3. Măsuri luate">
          <LegalList
            items={[
              "HTML semantic pentru instrument, listă de rezultate și documente legale;",
              "un landmark main pe pagină și skip-to-content;",
              "alternative textuale pentru logo și pentru previzualizările before/after (pe baza numelui de fișier);",
              "input nativ de fișier ca sursă de adevăr pentru tastatură și mobil;",
              "erori per fișier în text, nu doar prin culoare;",
              "respectarea prefers-reduced-motion;",
              "fără widgeturi terțe care ar capta focusul;",
              "documente legale în engleză și română pe același URL, cu link de salt la varianta în română.",
            ]}
          />
        </LegalArticle>

        <LegalArticle id="ro-compat" title="4. Specificații tehnice și compatibilitate">
          <p>
            Serviciul este un artifact static HTML, CSS și JavaScript, gândit pentru versiunile
            curente de Chromium și Firefox. Internet Explorer nu este suportat. Unele funcții de
            encode/decode depind de browser.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-limits" title="5. Limitări cunoscute">
          <LegalList
            items={[
              "WebKit nu este încă o probă obligatorie de release; Safari poate diferi.",
              "Calitatea și mărimea depind de encoderul browserului.",
              "Imaginile before/after sunt vizuale. Numele accesibil include numele fișierului; nu descriem conținutul pozei, pentru că nu îl vedem.",
              "Imaginile foarte mari pot fi respinse de plafoanele locale de resurse.",
              "Această declarație nu acoperă alexjungean.com sau panoul gazdei.",
            ]}
          />
        </LegalArticle>

        <LegalArticle id="ro-feedback" title="6. Feedback și alternative">
          <p>
            Dacă găsești o barieră, scrie la{" "}
            <LegalLink href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</LegalLink>.
            Include URL-ul, browserul și tehnologia asistivă, dacă o folosești, și ce nu ai putut
            face. Nu putem prelucra o imagine în locul tău, pentru că fișierele nu părăsesc
            dispozitivul. Putem repara interfața publică.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-enforcement" title="7. Cale de contestare">
          <p>
            Dacă nu ești mulțumit de răspuns, poți contacta {LEGAL.anpcName} (
            <LegalLink href={LEGAL.anpcUrl}>{LEGAL.anpcUrl}</LegalLink>) și, acolo unde este
            desemnată, autoritatea de supraveghere a pieței pentru accesibilitate digitală din
            transpunerea națională a Directivei (UE) 2019/882.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-prep" title="8. Întocmirea declarației">
          <p>
            Întocmită la {LEGAL.effectiveDateRo}, versiunea {LEGAL.version}, de operator, pe baza
            testelor axe, a revizuirii din tastatură, a tokenilor de contrast și a regulilor
            documentate ale proiectului. Va fi revizuită când se publică o rută nouă sau o
            schimbare materială de interfață.
          </p>
        </LegalArticle>
      </LegalTranslation>
    </LegalDocument>
  );
}
