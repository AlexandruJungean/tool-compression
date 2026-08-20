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
  title: "Legal Notice",
  description:
    "Operator identification for File Compression under Romanian e-commerce rules and the EU e-Commerce Directive.",
  alternates: { canonical: "/legal" },
};

export default function LegalNoticePage() {
  return (
    <LegalDocument
      path="/legal"
      title="Legal Notice"
      description="Identification of the service provider, hosting, intellectual property, and how to send a notice about the public pages."
    >
      <div lang="en" className="space-y-10">
        <LegalArticle id="en-provider" title="1. Service provider">
          <p>
            This notice is published to meet Article 5 of Directive 2000/31/EC and Article 4 of
            Romanian Law no. 365/2002 on electronic commerce, and related transparency duties.
          </p>
          <LegalTable
            caption="Identification of the provider"
            headers={["Item", "Information"]}
            rows={[
              ["Legal name", LEGAL.operatorLegalName],
              ["Public name", LEGAL.operatorPublicName],
              ["Product / trade name", LEGAL.productName],
              ["Legal form", "Natural person. No company is registered for this Service."],
              ["Country of establishment", LEGAL.operatorCountry],
              [
                "Geographic address",
                "Romania. The operator is a natural person and has not designated a separate business premises for this Service. The full postal address is provided without delay to any user or competent authority who asks in writing at the contact email, and will be published on this page when a business postal address is designated.",
              ],
              [
                "Email",
                <LegalLink key="email" href={`mailto:${LEGAL.contactEmail}`}>
                  {LEGAL.contactEmail}
                </LegalLink>,
              ],
              [
                "Service URL",
                <LegalLink key="service" href={LEGAL.serviceUrl}>
                  {LEGAL.serviceUrl}
                </LegalLink>,
              ],
              [
                "Portfolio",
                <LegalLink key="portfolio" href={LEGAL.portfolioUrl}>
                  {LEGAL.portfolioUrl}
                </LegalLink>,
              ],
              ["Telephone", "Not published. Use email."],
              [
                "Trade register / CUI",
                "Not applicable. This Service is not offered by a registered company. If that changes, this row will be updated.",
              ],
              [
                "VAT identification number",
                "Not applicable / not VAT-registered for this Service. If a VAT number is obtained, it will be published here.",
              ],
              ["Professional body / title", "Not applicable."],
              [
                "Supervisory authority for personal data",
                `${LEGAL.anspdcpName}, ${LEGAL.anspdcpAddress}, ${LEGAL.anspdcpEmail}, ${LEGAL.anspdcpUrl}`,
              ],
            ]}
          />
        </LegalArticle>

        <LegalArticle id="en-nature" title="2. Nature of the Service">
          <p>
            {LEGAL.productName} is a free information-society service: a browser-local still-image
            compressor for JPEG, PNG, and WebP. There is no price, subscription, in-app purchase,
            or paid contract attached to the public tool. If prices are ever introduced, they will
            be shown clearly, in EUR or RON as required, with taxes stated.
          </p>
          <p>
            The Service does not provide legal, medical, or archival advice. Output is produced by
            the browser encoder on your device.
          </p>
        </LegalArticle>

        <LegalArticle id="en-hosting" title="3. Hosting">
          <p>
            The published static artifact is hosted by {LEGAL.hostName}. The production hostname is{" "}
            {LEGAL.serviceUrl.replace("https://", "")}. A default host URL also exists at{" "}
            {LEGAL.defaultHostUrl.replace("https://", "")}. Git-triggered host rebuilds are not
            used for release; the operator uploads a tested artifact.
          </p>
          <p>
            {LEGAL.hostName} privacy information:{" "}
            <LegalLink href={LEGAL.hostPrivacyUrl}>{LEGAL.hostPrivacyUrl}</LegalLink>.
          </p>
        </LegalArticle>

        <LegalArticle id="en-ip" title="4. Intellectual property">
          <p>
            © {new Date().getFullYear()} {LEGAL.operatorLegalName}. All rights reserved, except
            rights in your own files and rights granted by third-party licences (including font
            licences).
          </p>
          <p>
            You may use the public Service under the <LegalLink href="/terms">Terms of Use</LegalLink>.
            That use is not a licence to copy the software, documentation, or brand assets except
            as needed to display the pages in a standard browser.
          </p>
        </LegalArticle>

        <LegalArticle id="en-notice" title="5. Notices about the public pages">
          <p>
            The Service does not host user files. There is no user-generated file for us to remove
            from a server. If you believe the public pages themselves (text, logo, or code as
            served) infringe your rights, send a notice to{" "}
            <LegalLink href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</LegalLink>{" "}
            including:
          </p>
          <LegalList
            items={[
              "your name and contact email;",
              "the work you claim and the exact URL;",
              "a description of the alleged infringement;",
              "a good-faith statement that the use is not authorised;",
              "a statement that the information is accurate and that you are the rightsholder or are authorised to act.",
            ]}
          />
          <p>
            We will assess notices about the pages we publish. We cannot delete a file that exists
            only on another person’s device.
          </p>
        </LegalArticle>

        <LegalArticle id="en-liability-info" title="6. Liability for information">
          <p>
            Public copy describes only implemented, tested behaviour. We do not claim reviews,
            certifications, file limits, or guarantees that are not evidenced. Links to other sites
            are informational. We do not control those sites.
          </p>
        </LegalArticle>

        <LegalArticle id="en-law" title="7. Applicable law">
          <p>
            The Service is operated from {LEGAL.operatorCountry} and is offered as an
            English-language tool. Romanian law and applicable EU law govern the operator’s
            information duties. Contractual terms are in the Terms of Use.
          </p>
        </LegalArticle>

        <LegalArticle id="en-related" title="8. Related documents">
          <LegalList
            items={[
              <LegalLink key="p" href="/privacy">
                Privacy Policy
              </LegalLink>,
              <LegalLink key="t" href="/terms">
                Terms of Use
              </LegalLink>,
              <LegalLink key="c" href="/cookies">
                Cookie Policy
              </LegalLink>,
              <LegalLink key="a" href="/accessibility">
                Accessibility Statement
              </LegalLink>,
            ]}
          />
        </LegalArticle>

        <LegalArticle id="en-control" title="9. Document control">
          <p>
            Version {LEGAL.version}, effective {LEGAL.effectiveDate}. English is the operative text
            of the Service. The Romanian version below is a complete translation.
          </p>
        </LegalArticle>
      </div>

      <LegalTranslation title="Mențiuni legale">
        <LegalArticle id="ro-provider" title="1. Prestatorul de servicii">
          <p>
            Această notă este publicată pentru a îndeplini art. 5 din Directiva 2000/31/CE și art.
            4 din Legea nr. 365/2002 privind comerțul electronic, precum și obligațiile corelate de
            transparență.
          </p>
          <LegalTable
            caption="Identificarea prestatorului"
            headers={["Element", "Informație"]}
            rows={[
              ["Nume legal", LEGAL.operatorLegalName],
              ["Nume public", LEGAL.operatorPublicName],
              ["Produs / denumire", LEGAL.productName],
              ["Formă juridică", "Persoană fizică. Pentru acest Serviciu nu este înregistrată o societate."],
              ["Țara de stabilire", "România"],
              [
                "Adresa geografică",
                "România. Operatorul este persoană fizică și nu a desemnat un sediu comercial separat pentru acest Serviciu. Adresa poștală completă se comunică fără întârziere oricărui utilizator sau autorități competente care o cere în scris la e-mailul de contact și va fi publicată pe această pagină când va fi desemnată o adresă poștală de afaceri.",
              ],
              [
                "E-mail",
                <LegalLink key="email-ro" href={`mailto:${LEGAL.contactEmail}`}>
                  {LEGAL.contactEmail}
                </LegalLink>,
              ],
              [
                "URL serviciu",
                <LegalLink key="service-ro" href={LEGAL.serviceUrl}>
                  {LEGAL.serviceUrl}
                </LegalLink>,
              ],
              ["Telefon", "Nu este publicat. Folosiți e-mailul."],
              [
                "Registrul comerțului / CUI",
                "Nu este cazul. Serviciul nu este oferit de o societate înregistrată. Dacă acest lucru se schimbă, rândul va fi actualizat.",
              ],
              [
                "Cod de TVA",
                "Nu este cazul / nu există înregistrare de TVA pentru acest Serviciu. Dacă se obține un cod, va fi publicat aici.",
              ],
              ["Organism profesional", "Nu este cazul."],
              [
                "Autoritate de supraveghere pentru date",
                `${LEGAL.anspdcpName}, ${LEGAL.anspdcpAddress}, ${LEGAL.anspdcpEmail}, ${LEGAL.anspdcpUrl}`,
              ],
            ]}
          />
        </LegalArticle>

        <LegalArticle id="ro-nature" title="2. Natura Serviciului">
          <p>
            {LEGAL.productName} este un serviciu gratuit al societății informaționale: un
            compresor de imagini statice, local în browser, pentru JPEG, PNG și WebP. Nu există
            preț, abonament sau contract plătit atașat instrumentului public. Dacă vor exista
            prețuri, vor fi afișate clar, cu taxele precizate.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-hosting" title="3. Găzduire">
          <p>
            Artifactul static publicat este găzduit de {LEGAL.hostName}. Hostname-ul de producție
            este {LEGAL.serviceUrl.replace("https://", "")}. Informații de confidențialitate ale
            gazdei: <LegalLink href={LEGAL.hostPrivacyUrl}>{LEGAL.hostPrivacyUrl}</LegalLink>.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-ip" title="4. Proprietate intelectuală">
          <p>
            © {new Date().getFullYear()} {LEGAL.operatorLegalName}. Toate drepturile rezervate,
            cu excepția drepturilor asupra fișierelor tale și a drepturilor din licențe terțe.
            Folosirea publică este reglementată de{" "}
            <LegalLink href="/terms">Termenii de utilizare</LegalLink>.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-notice" title="5. Notificări privind paginile publice">
          <p>
            Serviciul nu găzduiește fișiere de utilizator. Dacă considerați că paginile publice
            (text, logo sau cod servit) vă încalcă drepturile, trimiteți o notificare la{" "}
            <LegalLink href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</LegalLink>, cu
            datele de contact, opera, URL-ul exact, descrierea pretinsei încălcări și declarațiile
            de bună-credință și de exactitate.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-liability-info" title="6. Răspunderea pentru informații">
          <p>
            Textul public descrie doar comportamentul implementat și testat. Nu pretindem recenzii,
            certificări sau garanții fără probe. Linkurile către alte site-uri sunt informative.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-law" title="7. Legea aplicabilă">
          <p>
            Serviciul este operat din România și este oferit ca instrument în limba engleză. Legea
            română și dreptul UE aplicabil reglementează obligațiile de informare ale
            prestatorului. Clauzele contractuale sunt în Termenii de utilizare.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-related" title="8. Documente corelate">
          <LegalList
            items={[
              <LegalLink key="p-ro" href="/privacy">
                Politica de confidențialitate
              </LegalLink>,
              <LegalLink key="t-ro" href="/terms">
                Termeni de utilizare
              </LegalLink>,
              <LegalLink key="c-ro" href="/cookies">
                Politica de cookie-uri
              </LegalLink>,
              <LegalLink key="a-ro" href="/accessibility">
                Declarație de accesibilitate
              </LegalLink>,
            ]}
          />
        </LegalArticle>

        <LegalArticle id="ro-control" title="9. Controlul documentului">
          <p>
            Versiunea {LEGAL.version}, în vigoare din {LEGAL.effectiveDateRo}. Engleza este textul
            operativ al Serviciului.
          </p>
        </LegalArticle>
      </LegalTranslation>
    </LegalDocument>
  );
}
