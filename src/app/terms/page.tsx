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
  title: "Terms of Use",
  description:
    "Acceptable use, local processing limits, and warranty terms for File Compression.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalDocument
      path="/terms"
      title="Terms of Use"
      description="These Terms govern access to File Compression. They include acceptable use, intellectual-property rules, disclaimers, and liability limits that respect mandatory consumer law."
    >
      <div lang="en" className="space-y-10">
        <LegalArticle id="en-agreement" title="1. Agreement">
          <p>
            These Terms of Use (“Terms”) are a contract between you and{" "}
            <strong className="text-text">{LEGAL.operatorLegalName}</strong>, acting as{" "}
            {LEGAL.operatorPublicName} (“we”, “us”), for the information-society service{" "}
            {LEGAL.productName} at <LegalLink href={LEGAL.serviceUrl}>{LEGAL.serviceUrl}</LegalLink>{" "}
            (the “Service”).
          </p>
          <p>
            By accessing or using the Service you agree to these Terms and to the{" "}
            <LegalLink href="/privacy">Privacy Policy</LegalLink> and{" "}
            <LegalLink href="/cookies">Cookie Policy</LegalLink>. If you do not agree, do not use the
            Service.
          </p>
          <p>
            If you are a consumer in the European Union, the European Economic Area, or another
            jurisdiction that grants mandatory consumer protections, those protections apply and
            prevail over any clause that would restrict them.
          </p>
        </LegalArticle>

        <LegalArticle id="en-operator" title="2. Operator">
          <p>
            The Service is provided by {LEGAL.operatorLegalName}, a natural person established in{" "}
            {LEGAL.operatorCountry}. Contact:{" "}
            <LegalLink href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</LegalLink>. Full
            identification duties are set out in the <LegalLink href="/legal">Legal Notice</LegalLink>.
          </p>
        </LegalArticle>

        <LegalArticle id="en-service" title="3. The Service">
          <p>
            The Service is a free, browser-local still-image compressor. The only published
            compression routes are JPEG to JPEG, PNG to PNG, and WebP to WebP. There is no
            output-format selector and no format conversion.
          </p>
          <p>The Service:</p>
          <LegalList
            items={[
              "runs validation, decode, orientation, resize, encode, preview, and ZIP creation in this browser;",
              "does not create accounts, take payment, or issue API keys;",
              "does not upload source or derived bytes to a server;",
              "rejects animated input, SVG, AVIF, truncated or malformed containers, and every unregistered format;",
              "produces output with the browser encoder; output is not guaranteed to be lossless, smaller, or identical across browsers.",
            ]}
          />
          <p>
            Smart mode keeps format and oriented dimensions. A smaller valid candidate is written
            without copied source metadata. If the candidate is not strictly smaller, the original
            file is kept and marked already optimized.
          </p>
          <p>
            Resource ceilings (pixels, concurrency, timeout, and related limits) are those
            implemented in the current published build. We do not promise unlimited files, unlimited
            size, or a particular quality number in marketing copy.
          </p>
        </LegalArticle>

        <LegalArticle id="en-eligibility" title="4. Eligibility">
          <p>
            You must be at least 16 years old, or you must use the Service only with the
            authorisation of a parent or guardian where that is required. You must have the legal
            capacity to agree to these Terms.
          </p>
          <p>
            If you use the Service for an organisation, you confirm that you are allowed to bind
            that organisation.
          </p>
        </LegalArticle>

        <LegalArticle id="en-session" title="5. No account; local session">
          <p>
            There are no accounts, saved presets, or server-side queues. Selected files exist only
            in page memory for the current session. Closing the tab, using Reset, removing an item,
            or leaving the page discards that session. We cannot restore files we never received.
          </p>
          <p>The Service is not a backup, archive, or evidence-preservation system.</p>
        </LegalArticle>

        <LegalArticle id="en-licence" title="6. Licence to use the Service">
          <p>
            We grant you a personal, revocable, non-exclusive, non-transferable right to use the
            public Service to compress files you are allowed to process, for lawful purposes, in
            accordance with these Terms.
          </p>
          <p>This licence does not give you the right to:</p>
          <LegalList
            items={[
              "copy, republish, or frame the Service as your own product;",
              "scrape, overload, or probe the hosting infrastructure beyond ordinary use;",
              "reverse engineer the Service except to the extent mandatory law allows;",
              "remove proprietary notices from the public pages;",
              "use our name or the product name to imply certification, partnership, or endorsement.",
            ]}
          />
          <p>
            The source repository is proprietary. Public use of the website is not an open-source
            grant and is separate from any private licence of the code.
          </p>
        </LegalArticle>

        <LegalArticle id="en-your-files" title="7. Your files and responsibility">
          <p>
            You retain all rights in files you select and in outputs you download. We claim no
            ownership of your images. You are solely responsible for those files, for the lawfulness
            of processing them, and for anything you do with a downloaded file.
          </p>
          <p>You confirm that:</p>
          <LegalList
            items={[
              "you have the right to compress and, if you share the output, to share that output;",
              "the files do not infringe copyright, related rights, trade secrets, privacy, or personality rights of others;",
              "you will not use the Service to commit or facilitate a crime.",
            ]}
          />
          <p>
            We do not receive, store, host, index, or moderate file contents. The Service is not a
            hosting service or an online platform that disseminates user content to the public
            within the meaning of Regulation (EU) 2022/2065 (Digital Services Act). There is no
            hosted user file for us to take down.
          </p>
        </LegalArticle>

        <LegalArticle id="en-aup" title="8. Acceptable use">
          <p>You may not:</p>
          <LegalList
            items={[
              "process material you do not have the right to process;",
              "attempt to disrupt, overload, or bypass the host, the Content Security Policy, or other technical limits;",
              "introduce malware or use the Service as a delivery path for malware;",
              "misrepresent the Service as encrypted, certified, official, or capable of formats it rejects;",
              "use automated access that degrades the site for other visitors;",
              "send unlawful content to the contact email.",
            ]}
          />
          <p>
            Local processing does not legalise content that is illegal to possess or process on your
            device. Criminal and copyright law still apply to you.
          </p>
        </LegalArticle>

        <LegalArticle id="en-ip" title="9. Intellectual property">
          <p>
            The Service, the name “File Compression”, the public interface, the documentation, and
            the underlying software are proprietary to {LEGAL.operatorLegalName} unless a third-party
            licence says otherwise. All rights not expressly granted are reserved.
          </p>
          <p>
            Self-hosted fonts are used under their own licences (Clash Display under the Fontshare
            EULA; Inter under its published licence). JPEG, PNG, and WebP are format names. Their
            owners keep their trademarks. No affiliation is claimed.
          </p>
        </LegalArticle>

        <LegalArticle id="en-privacy" title="10. Privacy">
          <p>
            Personal data is described in the <LegalLink href="/privacy">Privacy Policy</LegalLink>.
            Cookies and similar technologies are described in the{" "}
            <LegalLink href="/cookies">Cookie Policy</LegalLink>. Those documents form part of these
            Terms.
          </p>
        </LegalArticle>

        <LegalArticle id="en-disclaimer" title="11. Disclaimers">
          <p>
            The Service is provided “as is” and “as available”. To the maximum extent permitted by
            law, we disclaim all warranties, express or implied, including merchantability, fitness
            for a particular purpose, quiet enjoyment, and non-infringement.
          </p>
          <p>In particular, we do not warrant that:</p>
          <LegalList
            items={[
              "the Service will be uninterrupted, error-free, or available in every browser;",
              "output will be smaller, lossless, colour-accurate, or identical on another device;",
              "every encoder, decoder, or capability probe will succeed in your browser;",
              "metadata stripping removes all identifying information from pixels;",
              "the Service will protect files on a compromised device or after you share them.",
            ]}
          />
          <p>
            Lossy JPEG and WebP encoding discards visual information by design. PNG re-encoding may
            change bytes even when pixels look the same. Consumers keep every statutory guarantee
            that cannot be excluded.
          </p>
        </LegalArticle>

        <LegalArticle id="en-liability" title="12. Limitation of liability">
          <p>
            To the maximum extent permitted by applicable law, we are not liable for indirect,
            incidental, special, consequential, or punitive damages, or for lost profits, lost data,
            lost output, business interruption, or substitute services, arising from the Service or
            from these Terms, whether in contract, tort, or otherwise.
          </p>
          <p>
            If we are liable despite the previous paragraph, our aggregate liability for all claims
            arising out of the Service is limited to the greater of (a) the amount you paid us for
            the Service in the twelve months before the claim (currently zero, because the Service
            is free) and (b) EUR 0, except where a higher minimum is mandatory.
          </p>
          <p>Nothing in these Terms excludes or limits liability for:</p>
          <LegalList
            items={[
              "intent (dol) or, where mandatory, gross negligence;",
              "death or personal injury caused by negligence;",
              "fraud or fraudulent misrepresentation;",
              "any liability that Romanian law or EU consumer law does not allow to be limited.",
            ]}
          />
          <p>
            If you are a consumer, you keep the rights that cannot be waived, including the right to
            a proportionate remedy if the Service is not in conformity with these Terms in a way
            that mandatory digital-content rules protect.
          </p>
        </LegalArticle>

        <LegalArticle id="en-indemnity" title="13. Indemnity">
          <p>
            If you are not a consumer, you will indemnify us against claims, damages, and reasonable
            legal costs arising from your unlawful use of the Service or from files you process, to
            the extent those claims are caused by you.
          </p>
          <p>
            If you are a consumer, this clause applies only to loss we suffer because of your
            breach of these Terms or your unlawful conduct, and only to the extent allowed.
          </p>
        </LegalArticle>

        <LegalArticle id="en-third" title="14. Third parties">
          <p>
            The static artifact is hosted by {LEGAL.hostName}. {LEGAL.portfolioUrl} and any other
            linked site are separate. We are not responsible for third-party content, availability,
            or terms. A link is not an endorsement.
          </p>
        </LegalArticle>

        <LegalArticle id="en-changes" title="15. Changes and availability">
          <p>
            We may modify, suspend, or discontinue the Service at any time, including changing
            ceilings, browsers we test, or published routes. We may update these Terms by posting a
            new version on this page with a new effective date.
          </p>
          <p>
            For consumers, a change that is not required by law and that materially worsens your
            position will, where mandatory rules require it, be announced in advance or will not
            bind you for the session already started. Continued use after the new date means you
            accept the new Terms for later use.
          </p>
        </LegalArticle>

        <LegalArticle id="en-termination" title="16. Termination">
          <p>
            You may stop using the Service at any time. We may block access, including at the
            host or CDN, if you breach these Terms or abuse the infrastructure. Sections that by
            nature should survive (intellectual property, disclaimers, liability, indemnity,
            governing law) survive termination.
          </p>
        </LegalArticle>

        <LegalArticle id="en-law" title="17. Governing law and disputes">
          <p>
            These Terms are governed by Romanian law, excluding conflict-of-law rules that would
            point to another law, without prejudice to mandatory consumer protections of your
            country of habitual residence in the EU/EEA.
          </p>
          <p>
            Contact us first at{" "}
            <LegalLink href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</LegalLink>.
            Consumers in Romania may also use {LEGAL.anpcName} (
            <LegalLink href={LEGAL.anpcUrl}>{LEGAL.anpcUrl}</LegalLink>) and the alternative dispute
            resolution entities listed by ANPC. Consumers may bring proceedings in the courts of
            their place of residence. We may bring proceedings in the courts of Romania, subject to
            mandatory consumer venue rules.
          </p>
        </LegalArticle>

        <LegalArticle id="en-boilerplate" title="18. Severability, entire agreement, no waiver">
          <p>
            If a clause is held invalid, the rest remains in force. These Terms, with the Privacy
            Policy, Cookie Policy, Legal Notice, and Accessibility Statement, are the entire
            agreement for use of the public Service. They do not create a partnership or employment
            relationship. A failure to enforce a right is not a waiver. You may not assign these
            Terms. We may assign them in connection with a transfer of the Service.
          </p>
        </LegalArticle>

        <LegalArticle id="en-contact" title="19. Contact">
          <p>
            <LegalLink href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</LegalLink>
          </p>
        </LegalArticle>
      </div>

      <LegalTranslation title="Termeni de utilizare">
        <LegalArticle id="ro-agreement" title="1. Acordul">
          <p>
            Acești Termeni de utilizare („Termenii”) sunt un contract între tine și{" "}
            <strong className="text-text">{LEGAL.operatorLegalName}</strong>, care acționează ca{" "}
            {LEGAL.operatorPublicName} („noi”), pentru serviciul societății informaționale{" "}
            {LEGAL.productName} de la <LegalLink href={LEGAL.serviceUrl}>{LEGAL.serviceUrl}</LegalLink>{" "}
            („Serviciul”).
          </p>
          <p>
            Prin accesarea sau folosirea Serviciului accepți acești Termeni,{" "}
            <LegalLink href="/privacy">Politica de confidențialitate</LegalLink> și{" "}
            <LegalLink href="/cookies">Politica de cookie-uri</LegalLink>. Dacă nu ești de acord, nu
            folosi Serviciul.
          </p>
          <p>
            Dacă ești consumator în Uniunea Europeană, în Spațiul Economic European sau într-o altă
            jurisdicție cu protecții obligatorii, acele protecții se aplică și prevalează asupra
            oricărei clauze care le-ar restrânge.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-operator" title="2. Prestatorul">
          <p>
            Serviciul este furnizat de {LEGAL.operatorLegalName}, persoană fizică stabilită în
            România. Contact:{" "}
            <LegalLink href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</LegalLink>.
            Identificarea completă este în <LegalLink href="/legal">Mențiunile legale</LegalLink>.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-service" title="3. Serviciul">
          <p>
            Serviciul este un compresor gratuit, local în browser, pentru imagini statice. Singurele
            rute publicate sunt JPEG → JPEG, PNG → PNG și WebP → WebP. Nu există selector de format
            de ieșire și nu există conversie de format.
          </p>
          <LegalList
            items={[
              "validarea, decodarea, orientarea, redimensionarea, encodarea, previzualizarea și crearea ZIP rulează în acest browser;",
              "nu există conturi, plăți sau chei API;",
              "nu se încarcă pe server octeți sursă sau derivați;",
              "se resping animațiile, SVG, AVIF, containerele trunchiate sau malformate și orice format neînregistrat;",
              "ieșirea este produsă de encoderul browserului; nu este garantat că este lossless, mai mică sau identică între browsere.",
            ]}
          />
          <p>
            Modul Smart păstrează formatul și dimensiunile orientate. Un candidat valid mai mic este
            scris fără metadatele copiate din sursă. Dacă candidatul nu este strict mai mic, se
            păstrează originalul.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-eligibility" title="4. Eligibilitate">
          <p>
            Trebuie să ai cel puțin 16 ani sau să folosești Serviciul doar cu autorizarea
            părintelui ori tutorelui, acolo unde legea o cere. Trebuie să ai capacitatea de a
            accepta acești Termeni.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-session" title="5. Fără cont; sesiune locală">
          <p>
            Nu există conturi, presetări salvate sau cozi pe server. Fișierele selectate există doar
            în memoria paginii pentru sesiunea curentă. Închiderea filei, Reset, eliminarea unui
            element sau părăsirea paginii distruge sesiunea. Nu putem recupera fișiere pe care nu le
            am primit. Serviciul nu este un sistem de backup sau de conservare a probelor.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-licence" title="6. Licența de folosire">
          <p>
            Îți acordăm un drept personal, revocabil, neexclusiv și netransferabil de a folosi
            Serviciul public pentru a comprima fișiere pe care ai dreptul să le prelucrezi, în
            scopuri legale, conform acestor Termeni.
          </p>
          <LegalList
            items={[
              "nu poți copia, republica sau încadra (frame) Serviciul ca produs propriu;",
              "nu poți supraîncărca sau sonda infrastructura de hosting dincolo de folosirea obișnuită;",
              "nu poți face reverse engineering decât în măsura permisă obligatoriu de lege;",
              "nu poți folosi numele nostru sau numele produsului pentru a sugera certificare sau parteneriat.",
            ]}
          />
          <p>
            Depozitul sursă este proprietar. Folosirea publică a site-ului nu este o licență
            open-source.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-your-files" title="7. Fișierele tale și răspunderea ta">
          <p>
            Păstrezi toate drepturile asupra fișierelor pe care le selectezi și asupra ieșirilor pe
            care le descarci. Nu pretindem proprietate asupra imaginilor tale. Ești singurul
            responsabil pentru acele fișiere și pentru legalitatea prelucrării.
          </p>
          <p>
            Nu primim, nu stocăm, nu găzduim, nu indexăm și nu moderăm conținutul fișierelor.
            Serviciul nu este un serviciu de hosting și nu este o platformă online care diseminează
            conținut de utilizator către public, în sensul Regulamentului (UE) 2022/2065 (DSA). Nu
            există un fișier găzduit pe care să îl putem retrage.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-aup" title="8. Folosire acceptabilă">
          <LegalList
            items={[
              "nu prelucra material la care nu ai drept;",
              "nu încerca să blochezi, să ocolești CSP-ul sau alte limite tehnice;",
              "nu introduce malware;",
              "nu prezenta Serviciul ca fiind criptat, certificat, oficial sau capabil de formate pe care le respinge;",
              "nu folosi acces automat care degradează site-ul pentru alți vizitatori;",
              "nu trimite conținut ilegal la adresa de contact.",
            ]}
          />
          <p>
            Prelucrarea locală nu legalizează un conținut ilegal de deținut sau de prelucrat pe
            dispozitivul tău.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-ip" title="9. Proprietate intelectuală">
          <p>
            Serviciul, denumirea „File Compression”, interfața publică, documentația și software-ul
            de bază sunt proprietatea lui {LEGAL.operatorLegalName}, dacă o licență terță nu
            prevede altfel. Fonturile self-hosted sunt folosite sub licențele lor. JPEG, PNG și WebP
            sunt denumiri de format; mărcile rămân ale titularilor.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-privacy" title="10. Confidențialitate">
          <p>
            Datele sunt descrise în <LegalLink href="/privacy">Politica de confidențialitate</LegalLink>.
            Cookie-urile sunt descrise în <LegalLink href="/cookies">Politica de cookie-uri</LegalLink>.
            Aceste documente fac parte din Termeni.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-disclaimer" title="11. Declinări de garanție">
          <p>
            Serviciul este oferit „ca atare” și „așa cum este disponibil”. În măsura maximă permisă
            de lege, declinăm toate garanțiile, exprese sau implicite, inclusiv vandabilitatea,
            adecvarea pentru un scop anume și neîncălcarea drepturilor.
          </p>
          <LegalList
            items={[
              "nu garantăm disponibilitate neîntreruptă sau lipsă de erori în fiecare browser;",
              "nu garantăm că ieșirea este mai mică, lossless sau identică pe alt dispozitiv;",
              "nu garantăm că eliminarea metadatelor șterge toate informațiile identificabile din pixeli;",
              "nu garantăm protecția fișierelor pe un dispozitiv compromis sau după ce le transmiți mai departe.",
            ]}
          />
          <p>Consumatorii păstrează toate garanțiile legale care nu pot fi înlăturate.</p>
        </LegalArticle>

        <LegalArticle id="ro-liability" title="12. Limitarea răspunderii">
          <p>
            În măsura maximă permisă de lege, nu răspundem pentru daune indirecte, incidentale,
            speciale, consecutive sau punitive, nici pentru profituri nerealizate, date pierdute
            sau întreruperea activității.
          </p>
          <p>
            Dacă totuși răspundem, răspunderea agregată este limitată la cea mai mare valoare dintre
            (a) suma pe care ne-ai plătit-o pentru Serviciu în cele douăsprezece luni anterioare
            (în prezent zero, Serviciul este gratuit) și (b) 0 EUR, exceptând un minim obligatoriu
            mai mare.
          </p>
          <p>Nimic din acești Termeni nu înlătură sau nu limitează răspunderea pentru:</p>
          <LegalList
            items={[
              "intenție (dol) sau, unde este obligatoriu, culpă gravă;",
              "deces sau vătămare corporală cauzate prin neglijență;",
              "fraudă sau declarație frauduloasă;",
              "orice răspundere pe care legea română sau dreptul european al consumatorului nu permite să o limităm.",
            ]}
          />
        </LegalArticle>

        <LegalArticle id="ro-indemnity" title="13. Despăgubire">
          <p>
            Dacă nu ești consumator, ne vei despăgubi pentru pretenții și costuri rezonabile
            cauzate de folosirea ta ilegală a Serviciului sau de fișierele pe care le prelucrezi.
            Dacă ești consumator, clauza se aplică doar pierderii suferite de noi din cauza
            încălcării Termenilor sau a conduitei tale ilegale, în măsura permisă.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-third" title="14. Terți">
          <p>
            Artifactul static este găzduit de {LEGAL.hostName}. {LEGAL.portfolioUrl} și orice alt
            site legat sunt separate. Un link nu este o recomandare.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-changes" title="15. Modificări și disponibilitate">
          <p>
            Putem modifica, suspenda sau întrerupe Serviciul oricând. Putem actualiza Termenii prin
            publicarea unei versiuni noi pe această pagină, cu o dată nouă de intrare în vigoare.
            Pentru consumatori, o modificare care nu este cerută de lege și care înrăutățește
            substanțial poziția ta va fi, acolo unde regulile obligatorii o cer, anunțată din
            timp sau nu te va lega pentru sesiunea deja începută.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-termination" title="16. Încetare">
          <p>
            Poți opri folosirea oricând. Putem bloca accesul, inclusiv la gazdă sau CDN, dacă
            încalci Termenii sau abuzezi infrastructura. Clauzele care prin natură trebuie să
            supraviețuiască rămân în vigoare.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-law" title="17. Legea aplicabilă și litigii">
          <p>
            Termenii sunt guvernați de legea română, fără a aduce atingere protecțiilor obligatorii
            ale consumatorului din țara ta de reședință obișnuită din UE/SEE.
          </p>
          <p>
            Contactează-ne mai întâi la{" "}
            <LegalLink href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</LegalLink>.
            Consumatorii din România pot apela la {LEGAL.anpcName} (
            <LegalLink href={LEGAL.anpcUrl}>{LEGAL.anpcUrl}</LegalLink>) și la entitățile SAL
            indicate de ANPC. Consumatorii pot introduce acțiuni la instanțele de la domiciliul
            lor.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-boilerplate" title="18. Divizibilitate, acordul complet, lipsa renunțării">
          <p>
            Dacă o clauză este invalidă, restul rămâne în vigoare. Acești Termeni, împreună cu
            Politica de confidențialitate, Politica de cookie-uri, Mențiunile legale și Declarația
            de accesibilitate, sunt acordul complet pentru folosirea Serviciului public.
          </p>
        </LegalArticle>

        <LegalArticle id="ro-contact" title="19. Contact">
          <p>
            <LegalLink href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</LegalLink>
          </p>
        </LegalArticle>
      </LegalTranslation>
    </LegalDocument>
  );
}
