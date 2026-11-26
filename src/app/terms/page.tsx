import type { Metadata } from "next";
import ThemeSync from "../ThemeSync";

export const metadata: Metadata = {
  title: "Kullanım Şartları | Salih Bozdemir",
  description:
    "postiz.salihbozdemir.com kullanım şartları — Türkçe ve İngilizce.",
};

const EMAIL = "salihbozdemir1@gmail.com";

const tr: { h: string; p: string[] }[] = [
  {
    h: "1. Kapsam ve Kabul",
    p: [
      "Bu kullanım şartları («Şartlar»), Salih Bozdemir tarafından işletilen ve https://postiz.salihbozdemir.com adresinde yayımlanan, kendi kendine barındırılan Postiz sosyal medya zamanlama aracını («Hizmet») kullanmaya ilişkindir.",
      "Hizmeti kullanarak (kayıt olarak, oturum açarak veya bir sosyal medya hesabı bağlayarak) bu Şartları kabul etmiş sayılırsınız.",
    ],
  },
  {
    h: "2. Hizmetin Tanımı ve Niteliği",
    p: [
      "Hizmet; video ve metin içeriklerini, kullanıcı tarafından belirlenen tarih ve saatte, kullanıcının kendi sosyal medya hesaplarına (TikTok dâhil) zamanlayarak yayımlamak için kullanılan bir araçtır.",
      "Hizmet, Salih Bozdemir'in kendi hesaplarına içerik zamanlamak amacıyla kurgulanmış kurum içi bir araçtır; herkese açık bir ticari hizmet olarak sunulmaz.",
    ],
  },
  {
    h: "3. Yalnızca Kendi Hesaplarının Bağlanması",
    p: [
      "Hizmete yalnızca kullanıcının sahibi olduğu veya kullanmaya açıkça yetkili olduğu sosyal medya hesapları bağlanabilir. Başka bir kişinin hesabı, izni olmadan bağlanamaz; parola paylaşımı, hesap çalma veya ele geçirilmiş hesap kullanımı yasaktır.",
      "Hesap bağlantıları, platformların resmî OAuth onay akışları (ör. TikTok Login Kit) üzerinden kurulur. Hizmet hiçbir sosyal medya parolasını istemez veya saklamaz.",
    ],
  },
  {
    h: "4. Kabul Edilebilir Kullanım",
    p: [
      "Hizmeti yalnızca amacına uygun biçimde kullanmayı kabul edersiniz. Aşağıdakiler yasaktır: (a) yasa dışı, zararlı, hakaretamiz, müstehcen veya üçüncü kişilerin haklarını ihlâl eden içerik yayımlamak; (b) Hizmeti spam, bot trafiği, veri kazıma (scraping) veya aşırı/otomatik istek göndermek için kullanmak; (c) Hizmetin güvenliğini test etmeye, kırmaya veya izinsiz erişim sağlamaya çalışmak; (d) üçüncü kişilere Hizmeti satmak, kiralamak veya erişim sağlamak.",
      "Yayınlanan içerikten, içeriği oluşturan ve yayımlatan kullanıcı sorumludur.",
    ],
  },
  {
    h: "5. Üçüncü Taraf Platformlara İlişkin Hükümler",
    p: [
      "Hizmetin, TikTok ve diğer platformlarla etkileşimi ilgili platformların kendi kullanım şartlarına ve API politikalarına tabidir. Bir platform, API erişimini kısıtlarsa veya hesabı kapatırsa Hizmetin ilgili işlevi çalışmayabilir; bu durumlar Hizmetin kusuru sayılmaz.",
    ],
  },
  {
    h: "6. Fikri Mülkiyet",
    p: [
      "Hizmet yazılımına ilişkin haklar saklıdır. Kullanıcı, Hizmete yüklediği ve yayımladığı içeriğin tüm haklarını ve sorumluluğunu korur.",
    ],
  },
  {
    h: "7. Garanti Reddi",
    p: [
      "Hizmet «olduğu gibi» («as is») sunulur. Belirli bir amaca uygunluk, kesintisiz çalışma, hatasız işlem veya zamanlama doğruluğu dâhil ancak bunlarla sınırlı olmamak üzere açık veya zımni hiçbir garanti verilmez.",
    ],
  },
  {
    h: "8. Sorumluluğun Sınırlandırılması",
    p: [
      "Hizmetin kullanımından doğabilecek dolaylı, arızi, sonuçsal zararlar, kâr kaybı veya veri kaybı için, kusurdan bağımsız olarak, işbu Şartlar kapsamında hiçbir sorumluluk kabul edilmez. Yasal olarak sorumluluğun sınırlandırılamadığı hâller saklıdır.",
    ],
  },
  {
    h: "9. Değişiklikler ve Erişimin Durdurulması",
    p: [
      "Hizmet zamanla değiştirilebilir, güncellenebilir veya durdurulabilir. Bu Şartlar güncellenebilir; güncel sürüm bu sayfada yayımlanır ve yayımlanmasıyla yürürlüğe girer. Şartlara aykırı kullanımda Hizmet erişimi askıya alınabilir veya sonlandırılabilir.",
    ],
  },
  {
    h: "10. Uygulanacak Hukuk ve Uyuşmazlık Çözümü",
    p: [
      "Bu Şartlar Türkiye Cumhuriyeti hukukuna tabidir. Uyuşmazlıklarda Türkiye mahkemeleri ve icra daireleri yetkilidir; önce iyi niyetli görüşme ile çözüm denenir.",
    ],
  },
  {
    h: "11. Yürürlük",
    p: [
      "Bu Şartlar 26 Kasım 2026 tarihinde yürürlüğe girmiştir.",
    ],
  },
  {
    h: "12. İletişim",
    p: [
      "Bu Şartlara ilişkin tüm sorular için: " + EMAIL + ".",
    ],
  },
];

const en: { h: string; p: string[] }[] = [
  {
    h: "1. Scope and Acceptance",
    p: [
      "These terms of service (the \u201cTerms\u201d) govern the use of the self-hosted Postiz social media scheduling tool (the \u201cService\u201d) operated by Salih Bozdemir and published at https://postiz.salihbozdemir.com.",
      "By using the Service \u2014 by registering, signing in, or connecting a social media account \u2014 you accept these Terms.",
    ],
  },
  {
    h: "2. Description and Nature of the Service",
    p: [
      "The Service is a tool for scheduling videos and text content to be published, at a date and time chosen by the user, to the user's own social media accounts (including TikTok).",
      "The Service is an in-house tool set up to schedule content to Salih Bozdemir's own accounts; it is not offered as a public commercial service.",
    ],
  },
  {
    h: "3. Only Your Own Accounts",
    p: [
      "Only social media accounts owned by the user, or for which the user is clearly authorised, may be connected to the Service. Another person's account may not be connected without permission; password sharing, account theft and use of compromised accounts are prohibited.",
      "Account connections are established through the platforms' official OAuth consent flows (e.g. the TikTok Login Kit). The Service never asks for or stores any social media password.",
    ],
  },
  {
    h: "4. Acceptable Use",
    p: [
      "You agree to use the Service only for its intended purpose. The following are prohibited: (a) publishing illegal, harmful, defamatory, obscene content or content infringing third-party rights; (b) using the Service for spam, bot traffic, data scraping or excessive/automated requests; (c) attempting to test, break or gain unauthorised access to the Service's security; (d) selling, renting or providing access to the Service to third parties.",
      "The user who creates and publishes content is responsible for that content.",
    ],
  },
  {
    h: "5. Third-Party Platforms",
    p: [
      "The Service's interaction with TikTok and other platforms is subject to those platforms' own terms and API policies. If a platform restricts API access or closes an account, the affected function of the Service may stop working; this is not deemed a fault of the Service.",
    ],
  },
  {
    h: "6. Intellectual Property",
    p: [
      "Rights in the Service software are reserved. The user retains all rights and responsibility for the content they upload and publish through the Service.",
    ],
  },
  {
    h: "7. Warranty Disclaimer",
    p: [
      "The Service is provided \u201cas is\u201d. No express or implied warranty is given, including but not limited to fitness for a particular purpose, uninterrupted operation, error-free processing or scheduling accuracy.",
    ],
  },
  {
    h: "8. Limitation of Liability",
    p: [
      "No liability is accepted under these Terms for indirect, incidental or consequential damages, loss of profit or loss of data arising from use of the Service, regardless of fault. Cases where liability cannot be limited by law are reserved.",
    ],
  },
  {
    h: "9. Changes and Termination of Access",
    p: [
      "The Service may be modified, updated or discontinued over time. These Terms may be updated; the current version is published on this page and enters into force upon publication. Access to the Service may be suspended or terminated for use that violates the Terms.",
    ],
  },
  {
    h: "10. Governing Law and Disputes",
    p: [
      "These Terms are governed by the laws of the Republic of Türkiye. Turkish courts and enforcement offices have jurisdiction over disputes; disputes are first attempted to be resolved through good-faith negotiation.",
    ],
  },
  {
    h: "11. Effective Date",
    p: [
      "These Terms entered into force on 26 November 2026.",
    ],
  },
  {
    h: "12. Contact",
    p: [
      "For all questions regarding these Terms: " + EMAIL + ".",
    ],
  },
];

function Section({ items, id }: { items: { h: string; p: string[] }[]; id: string }) {
  return (
    <div id={id} className="scroll-mt-24">
      {items.map((s, i) => (
        <section key={i} className="mb-8">
          <h2 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">{s.h}</h2>
          {s.p.map((t, j) => (
            <p key={j} className="mb-3 leading-relaxed text-gray-700 dark:text-gray-300">
              {t}
            </p>
          ))}
        </section>
      ))}
    </div>
  );
}

export default function TermsPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-12">
      <ThemeSync />
      <header className="mb-10">
        <p className="text-sm text-gray-500 mb-2">
          <a href="/" className="hover:underline text-indigo-500">salihbozdemir.com</a>
          {" \u203a Kullanım Şartları / Terms of Service"}
        </p>
        <h1 className="text-3xl md:text-4xl font-bold mb-2 text-gray-900 dark:text-white">
          Kullanım Şartları
        </h1>
        <p className="text-gray-500 dark:text-gray-400">Yürürlük: 26 Kasım 2026</p>
        <p className="text-sm text-gray-500 mt-4">
          Bu sayfa iki dildir: Türkçe (aşağıda) ve{" "}
          <a href="#english" className="text-indigo-500 hover:underline">English (full translation)</a>.
        </p>
      </header>

      <Section items={tr} id="turkce" />

      <hr className="my-12 border-gray-200 dark:border-gray-700" />

      <header id="english" className="scroll-mt-24 mb-10">
        <h1 className="text-3xl md:text-4xl font-bold mb-2 text-gray-900 dark:text-white">
          Terms of Service (English)
        </h1>
        <p className="text-gray-500 dark:text-gray-400">Effective: 26 November 2026</p>
        <p className="text-sm text-gray-500 mt-4">
          <a href="#turkce" className="text-indigo-500 hover:underline">Türkçe sürüm için buraya tıklayın.</a>
        </p>
      </header>

      <Section items={en} id="english-body" />

      <footer className="mt-12 pt-6 border-t border-gray-200 dark:border-gray-700 text-sm text-gray-500">
        <p>
          Kullanım Şartları / Terms of Service © 2026 Salih Bozdemir.{" "}
          <a href="/privacy" className="text-indigo-500 hover:underline">Gizlilik Politikası / Privacy Policy</a>
        </p>
      </footer>
    </main>
  );
}
