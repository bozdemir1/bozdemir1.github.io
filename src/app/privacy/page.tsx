import type { Metadata } from "next";
import ThemeSync from "../ThemeSync";

export const metadata: Metadata = {
  title: "Gizlilik Politikası | Salih Bozdemir",
  description:
    "postiz.salihbozdemir.com gizlilik politikası — KVKK uyumlu, Türkçe ve İngilizce.",
};

const EMAIL = "salihbozdemir1@gmail.com";

const tr: { h: string; p: string[] }[] = [
  {
    h: "1. Veri Sorumlusu",
    p: [
      "Bu gizlilik politikası, Salih Bozdemir tarafından işletilen ve https://postiz.salihbozdemir.com adresinde yayımlanan, kendi kendine barındırılan (self-hosted) Postiz sosyal medya zamanlama aracı («Hizmet») için geçerlidir.",
      "6698 sayılı Kişisel Verilerin Korunması Kanunu («KVKK») kapsamında veri sorumlusu: Salih Bozdemir. İletişim: " + EMAIL + ".",
    ],
  },
  {
    h: "2. Kapsam",
    p: [
      "Bu politika, Hizmete kayıt olarak, Hizmeti kullanarak ve Hizmet aracılığıyla bir sosyal medya hesabı (TikTok dahil) bağlayarak işlenen tüm kişisel veriler için geçerlidir. Hizmet yalnızca veri sorumlusunun kendi sosyal medya hesaplarına zamanlanmış yayın yapmak amacıyla kullanılan kurum içi bir araçtır; herkese açık bir hizmet değildir.",
    ],
  },
  {
    h: "3. İşlenen Kişisel Veriler",
    p: [
      "TikTok Login Kit aracılığıyla: TikTok kullanıcı adı, görünen ad, profil fotoğrafı (avatar) ve TikTok tarafından sağlanan açık kullanıcı tanımlayıcısı (open_id).",
      "Hizmete yüklenen içerik: yayımlanmak üzere yüklenen videolar, video başlıkları/altyazıları ve etiketler (hashtag'ler).",
      "Hesap ve oturum verileri: Hizmet kayıt e-posta adresi ve oturum bilgileri; sosyal medya platformları tarafından verilen erişim (access) ve yenileme (refresh) token'ları — bunlar yalnızca Hizmetin kendi veritabanında saklanır.",
      "Hizmet, TikTok hesabının parolasını hiçbir aşamada görmez, istemez veya saklamaz. Bağlantı yalnızca TikTok'ün resmî OAuth onay akışı üzerinden kurulur.",
    ],
  },
  {
    h: "4. İşleme Amaçları ve Hukuki Sebep",
    p: [
      "Veriler yalnızca şu amaçlarla işlenir: (a) Hizmet hesabının oluşturulması ve oturumun yönetimi; (b) bağlanan TikTok hesabının tanınması; (c) kullanıcı tarafından hazırlanan içeriklerin, kullanıcı tarafından belirlenen tarih ve saatte ilgili hesaba zamanlanarak yayımlanması.",
      "Hukuki sebep: sözleşmenin kurulması ve ifası (KVKK m. 5/2-c) ile meşru menfaat (KVKK m. 5/2-f). Hizmet herkese açık olmadığından veri sorumlusu dışında üçüncü kişi verisi işlenmez.",
    ],
  },
  {
    h: "5. Aktarma ve Paylaşım",
    p: [
      "Kişisel veriler hiçbir üçüncü tarafa satılmaz, kiralanmaz, pazarlanmaz veya ticari amaçla paylaşılmaz.",
      "Tek aktarım, işlevin gereği olarak verilerin TikTok'ün resmî API'sine gönderilmesidir: yüklenen video ve yayınlama bilgisi, yalnızca kullanıcının kendi TikTok hesabına gönderilmek üzere TikTok Content Posting API'lerine iletilir. Profil bilgileri ve token'lar TikTok'ün kendisinden alınır ve Hizmetin kendi sunucusunda kalır.",
      "Veriler; reklam, profiling, veri analizi veya takip (tracking) amaçlarıyla hiçbir biçimde kullanılmaz ve bu amaçla hiçbir analitik/izleme servisine aktarılmaz.",
    ],
  },
  {
    h: "6. Saklama ve Silme",
    p: [
      "Veriler, Hizmetin çalışması için gerekli olduğu süre boyunca saklanır. Hesap silindiğinde veya ilgili sosyal medya hesabı bağlantısı kaldırıldığında, hesaba ilişkin veriler (profil bilgileri, token'lar, zamanlanmamış içerikler) makul bir süre içinde (en geç 30 gün) kalıcı olarak silinir veya anonim hâle getirilir.",
      "Verilerin silinmesini, düzeltilmesini veya hesabın tamamen kaldırılmasını istemek için " + EMAIL + " adresine başvurulabilir. Talepler, KVKK m. 11 kapsamında en kısa sürede ve en geç 30 gün içinde yanıtlanır.",
    ],
  },
  {
    h: "7. Veri Sahibinin Hakları (KVKK m. 11)",
    p: [
      "Kişisel veri sahibi, veri sorumlusuna başvurarak: verilerinin işlenip işlenmediğini öğrenme, işlenmişse buna ilişkin bilgi talep etme, işlenme amacını ve amaca uygun kullanılıp kullanılmadığını öğrenme, eksik/yanlış işlenmişse düzeltilmesini isteme, KVKK'da öngörülen şartlarla silinmesini veya yok edilmesini isteme, aktarıldığı üçüncü kişileri bilme ve işlenen verilere ilişkin zararın giderilmesini talep etme haklarına sahiptir.",
    ],
  },
  {
    h: "8. Güvenlik",
    p: [
      "Veriler, erişimi kısıtlanmış, kendi sunucumuzda barındırılan bir veritabanında saklanır. Token'lar ve oturum verileri HTTPS ile şifreli biçimde aktarılır. Veri sorumlusu, verilerin korunması için makul teknik ve idari önlemleri alır; olası bir veri ihlâlinde KVKK m. 12 ve ilgili mevzuat uyarınca gerekli bildirimler yapılır.",
    ],
  },
  {
    h: "9. Çerezler",
    p: [
      "Hizmet yalnızca oturumun açık kalmasını sağlamak için zorunlu bir oturum çerezi (session cookie) kullanır. Oturum çerezi kimlik doğrulama için zorunludur; kapatıldığında oturum sonlanır. Hizmette reklam, takip veya üçüncü taraf analitik çerezi kullanılmaz.",
    ],
  },
  {
    h: "10. Çocuklara İlişkin Veri",
    p: [
      "Hizmet, 18 yaşın altındaki kişilere yönelik değildir ve bilinçli olarak çocuklardan veri toplamaz.",
    ],
  },
  {
    h: "11. Politika Değişiklikleri ve Yürürlük",
    p: [
      "Bu politika, 26 Kasım 2026 tarihinde yürürlüğe girmiştir. Politikanın güncel sürümü bu sayfada yayımlanır; önemli değişikliklerde sayfada yeni yürürlük tarihi belirtilir. Yürürlükteki mevzuatla çelişen hükümlerde mevzuat hükmü uygulanır.",
    ],
  },
  {
    h: "12. İletişim",
    p: [
      "Gizlilikle ilgili tüm soru, talep ve başvurular için: " + EMAIL + ".",
    ],
  },
];

const en: { h: string; p: string[] }[] = [
  {
    h: "1. Data Controller",
    p: [
      "This privacy policy applies to the self-hosted Postiz social media scheduling tool (the \u201cService\u201d) operated by Salih Bozdemir and published at https://postiz.salihbozdemir.com.",
      "Under Turkey's Personal Data Protection Law No. 6698 (\u201cKVKK\u201d), the data controller is Salih Bozdemir. Contact: " + EMAIL + ".",
    ],
  },
  {
    h: "2. Scope",
    p: [
      "This policy covers all personal data processed when registering for, using, or connecting a social media account (including TikTok) through the Service. The Service is an in-house tool used solely to schedule posts to the data controller's own social media accounts; it is not a public service.",
    ],
  },
  {
    h: "3. Personal Data Processed",
    p: [
      "Via the TikTok Login Kit: TikTok username, display name, profile picture (avatar) and the open user identifier (open_id) provided by TikTok.",
      "Content uploaded to the Service: videos, video titles/captions and hashtags uploaded for publication.",
      "Account and session data: the Service registration e-mail address and session information; access and refresh tokens issued by the social media platforms \u2014 these are stored only in the Service's own database.",
      "The Service never sees, requests or stores the TikTok account password. The connection is established exclusively through TikTok's official OAuth consent flow.",
    ],
  },
  {
    h: "4. Purposes and Legal Basis",
    p: [
      "Data is processed only to: (a) create and manage the Service account and session; (b) identify the connected TikTok account; (c) publish the user's prepared content to that account at the date and time chosen by the user.",
      "Legal basis: establishment and performance of a contract (KVKK Art. 5/2-c) and legitimate interest (KVKK Art. 5/2-f). Since the Service is not public, no third-party personal data is processed.",
    ],
  },
  {
    h: "5. Disclosure and Sharing",
    p: [
      "Personal data is never sold, rented, marketed or commercially shared with any third party.",
      "The only disclosure is sending data to TikTok's official API as required by the feature: the uploaded video and publication details are transmitted to TikTok's Content Posting APIs solely to post to the user's own TikTok account. Profile data and tokens are received from TikTok itself and remain on the Service's own server.",
      "Data is never used for advertising, profiling, data analytics or tracking, and is never forwarded to any analytics or tracking service for such purposes.",
    ],
  },
  {
    h: "6. Retention and Deletion",
    p: [
      "Data is retained for as long as the Service requires it to operate. When the account is deleted or a social media connection is removed, the related data (profile information, tokens, unscheduled content) is permanently deleted or anonymised within a reasonable period (at most 30 days).",
      "To request deletion, correction or complete removal of data, contact " + EMAIL + ". Requests are answered within the scope of KVKK Art. 11 as soon as possible and at latest within 30 days.",
    ],
  },
  {
    h: "7. Rights of the Data Subject (KVKK Art. 11)",
    p: [
      "The data subject may, by applying to the data controller: learn whether their data is being processed; request information if it is; learn the purpose of processing and whether the data is used appropriately; request correction of incomplete or incorrect data; request deletion or destruction under the conditions set out in the KVKK; learn the third parties to whom data is transferred; and claim compensation for damages arising from unlawful processing.",
    ],
  },
  {
    h: "8. Security",
    p: [
      "Data is stored in a database on our own server with restricted access. Tokens and session data are transferred encrypted over HTTPS. The data controller takes reasonable technical and administrative measures to protect the data; in the event of a breach, the notifications required by KVKK Art. 12 and applicable law are made.",
    ],
  },
  {
    h: "9. Cookies",
    p: [
      "The Service uses only a strictly necessary session cookie to keep the user logged in. The session cookie is required for authentication; when it is disabled the session ends. No advertising, tracking or third-party analytics cookies are used.",
    ],
  },
  {
    h: "10. Children's Data",
    p: [
      "The Service is not directed at persons under 18 and does not knowingly collect data from children.",
    ],
  },
  {
    h: "11. Changes and Effective Date",
    p: [
      "This policy entered into force on 26 November 2026. The current version is published on this page; material changes are reflected with an updated effective date. Where a provision conflicts with applicable law, the law prevails.",
    ],
  },
  {
    h: "12. Contact",
    p: [
      "For all privacy-related questions, requests and applications: " + EMAIL + ".",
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

export default function PrivacyPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-12">
      <ThemeSync />
      <header className="mb-10">
        <p className="text-sm text-gray-500 mb-2">
          <a href="/" className="hover:underline text-indigo-500">salihbozdemir.com</a>
          {" \u203a Gizlilik Politikas\u0131 / Privacy Policy"}
        </p>
        <h1 className="text-3xl md:text-4xl font-bold mb-2 text-gray-900 dark:text-white">
          Gizlilik Politikası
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
          Privacy Policy (English)
        </h1>
        <p className="text-gray-500 dark:text-gray-400">Effective: 26 November 2026</p>
        <p className="text-sm text-gray-500 mt-4">
          <a href="#turkce" className="text-indigo-500 hover:underline">Türkçe sürüm için buraya tıklayın.</a>
        </p>
      </header>

      <Section items={en} id="english-body" />

      <footer className="mt-12 pt-6 border-t border-gray-200 dark:border-gray-700 text-sm text-gray-500">
        <p>
          Gizlilik Politikası / Privacy Policy © 2026 Salih Bozdemir.{" "}
          <a href="/terms" className="text-indigo-500 hover:underline">Kullanım Şartları / Terms of Service</a>
        </p>
      </footer>
    </main>
  );
}
