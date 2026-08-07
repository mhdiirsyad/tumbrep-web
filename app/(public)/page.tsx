import { ArrowRight, Building2, Calendar, ChartColumn, Eye, Flag, GraduationCap, HandCoins, MountainSnow, ScrollText, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getPublicArticles } from "@/lib/actions/article.action";
import { getLatestStatistics } from "@/lib/actions/statistic.action";
import { formatArticleDate } from "@/components/app/article-card";
import { description, misi, visi } from "@/lib/constants/profile_info/description";
import { getPublicProducts } from "@/lib/actions/product.action";
import ProductCard from "@/components/merchant/product-card";
import DestinationCard from "@/components/app/destination-card";
import { getDestinationsWithLocation } from "@/lib/actions/destination.action";
import { getAllPotensi } from "@/lib/actions/potensi.action";
import PotensiCard from "@/components/app/potensi/potensi-card";

/** Icon per kategori statistik — fallback ChartColumn */
const STATISTIC_ICONS: Record<string, React.ReactNode> = {
  penduduk: <Users className="text-primary mb-unit w-8 h-8" />,
  wilayah: <MountainSnow className="text-secondary mb-unit w-8 h-8" />,
  fasilitas: <Building2 className="text-primary-container mb-unit w-8 h-8" />,
  ekonomi: <HandCoins className="text-secondary mb-unit w-8 h-8" />,
  pendidikan: <GraduationCap className="text-primary mb-unit w-8 h-8" />,
}

export default async function Home() {
  const [{ data: latestArticles }, { data: statistics }, { products }, { data: destinations }, { potensi }] = await Promise.all([
    getPublicArticles(3),
    getLatestStatistics(),
    getPublicProducts(),
    getDestinationsWithLocation(),
    getAllPotensi("")
  ])
  const statisticYear = statistics?.[0]?.year
  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans dark:bg-black bg-primary">
      <main className="flex flex-1 w-full flex-col justify-between items-center dark:bg-black sm:items-start">
        {/* Hero section */}
        <section className="relative w-full h-132.5 min-h-100 flex items-end pb-stack-lg px-margin-mobile">
          <div className="absolute inset-0 z-0">
            <Image
              className="dark:invert object-cover w-full h-full"
              src="/view_desa.png"
              alt="Next.js logo"
              sizes="100vw"
              height={1000}
              width={400}
              priority
            />
            <div className="absolute inset-0 bg-linear-to-t from-on-surface/90 via-on-surface/40 to-transparent"></div>
          </div>
          <div className="relative z-10 w-full">
            <h1 className="text-on-primary text-3xl mb-stack-sm drop-shadow-md">Selamat Datang di Desa Tumbrep</h1>
            <p className="text-lg text-surface-container-low drop-shadow-sm">Membangun masyarakat yang rukun, mandiri, dan berwawasan lingkungan.</p>
          </div>
        </section>
        {/* About Section */}
        <section className="w-full px-margin-mobile py-stack-lg bg-surface">
          <div className="flex items-center gap-3 mb-stack-md">
            <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container">
              <ScrollText className="text-primary-fixed-dim w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-primary">Profile Desa</h2>
          </div>
          <div className="bg-surface-container-low rounded-xl p-stack-md shadow-sm border border-outline-variant">
            <p className="font-body-md text-body-md text-on-surface-variant mb-stack-md">
              {description}
            </p>
            <div className="space-y-stack-sm">
              <div className="flex gap-3 items-start">
                <Eye className="text-secondary w-8 h-8" />
                <div>
                  <strong className="text-lg text-on-surface block">Visi</strong>
                  <span className="text-md text-on-surface-variant">{visi}</span>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <Flag className="text-secondary w-8 h-8" />
                <div>
                  <strong className="font-label-lg text-label-lg text-on-surface block">Misi</strong>
                  <span className="font-body-md text-body-md text-on-surface-variant">{misi}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-stack-lg w-full">
            <iframe src="https://drive.google.com/file/d/148n05UldjKRYBbalOnxYryhytb6OdP97/preview"
            title="Profile"
            allowFullScreen
            className="w-full aspect-video rounded-xl shadow-sm border border-outline-variant"
          />
          </div>
        </section>
        <section className="w-full px-margin-mobile py-stack-lg bg-surface-container-lowest">
          {/* <iframe src="https://drive.google.com/file/d/1eCN91Y78tMjTk-fKiwEjsN_qpWE-kJTh/preview" width="640" height="480"></iframe> */}
        </section>
        {/* Statistik Section */}
        <section className="w-full px-margin-mobile py-stack-lg bg-surface-container-lowest">
          <h2 className="text-2xl font-bold text-primary mb-stack-md text-center">
            Statistik Desa{statisticYear ? ` ${statisticYear}` : ''}
          </h2>
          {(!statistics || statistics.length === 0) ? (
            <p className="text-center font-body-md text-body-md text-on-surface-variant">Belum ada data statistik.</p>
          ) : (
            <div className="grid grid-cols-2 gap-gutter">
              {statistics.map((stat, index) => (
                <div
                  key={stat.id}
                  className={`bg-surface rounded-xl p-stack-md text-center shadow-sm border border-outline-variant flex flex-col items-center justify-center ${statistics.length % 2 !== 0 && index === statistics.length - 1 ? 'col-span-2' : ''
                    }`}
                >
                  {STATISTIC_ICONS[stat.category] ?? <ChartColumn className="text-primary mb-unit w-8 h-8" />}
                  <span className="text-xl font-semibold text-on-surface block">{stat.value.toLocaleString('id-ID')}</span>
                  <span className="text-lg font-semibold text-on-surface-variant">{stat.label}</span>
                </div>
              ))}
            </div>
          )}
        </section>
        {/* Potensi Section */}
        <section className="w-full px-margin-mobile py-stack-lg bg-surface">
          <div className="flex items-center justify-between mb-stack-md">
            <h2 className="text-2xl font-bold text-primary">Potensi Desa</h2>
            <Link className="lg text-secondary hover:underline flex items-center" href="/catalog">
              Lihat Semua <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          {(!potensi || potensi.length === 0) ? (
            <p className="font-body-md text-body-md text-on-surface-variant">Belum ada Produk UMKM desa.</p>
          ) : (
            <div className="flex flex-row overflow-x-auto gap-stack-md pb-stack-md snap-x snap-mandatory -mx-margin-mobile px-margin-mobile scrollbar-none">
                {potensi.slice(0, 6).map((potensi) => (
                <div key={potensi.id} className="snap-center shrink-0 min-w-62.5 md:min-w-70">
                  <PotensiCard potensi={potensi} isAdmin={false} />
                </div>
              ))}
            </div> 
          )}
        </section>
        {/* UMKM Section */}
        <section className="w-full px-margin-mobile py-stack-lg bg-surface">
          <div className="flex items-center justify-between mb-stack-md">
            <h2 className="text-2xl font-bold text-primary">UMKM Desa</h2>
            <Link className="lg text-secondary hover:underline flex items-center" href="/catalog">
              Lihat Semua <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          {(!products || products.length === 0) ? (
            <p className="font-body-md text-body-md text-on-surface-variant">Belum ada Produk UMKM desa.</p>
          ) : (
            <div className="flex flex-row overflow-x-auto gap-stack-md pb-stack-md snap-x snap-mandatory -mx-margin-mobile px-margin-mobile scrollbar-none">
                {products.slice(0, 6).map((product) => (
                <div key={product.product.id} className="snap-center shrink-0 min-w-62.5 md:min-w-70">
                  <ProductCard product={product.product} store={product.store} isAuth={false} />
                </div>
              ))}
            </div> 
          )}
        </section>
        {/* Wisata Section */}
        <section className="w-full px-margin-mobile py-stack-lg bg-surface">
          <div className="flex items-center justify-between mb-stack-md">
            <h2 className="text-2xl font-bold text-primary">Wisata Desa</h2>
            <Link className="lg text-secondary hover:underline flex items-center" href="/tour">
              Lihat Paket Wisata <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          {(!destinations || destinations.length === 0) ? (
            <p className="font-body-md text-body-md text-on-surface-variant">Belum ada Destinasi Wisata desa.</p>
          ) : (
            <div className="flex overflow-x-auto gap-stack-md pb-stack-md snap-x snap-mandatory -mx-margin-mobile px-margin-mobile scrollbar-none">
              {destinations.slice(0, 6).map((destination) => (
                <div key={destination.id} className="snap-center shrink-0 min-w-62.5 md:min-w-75">
                  <DestinationCard destination={destination} />
                </div>
              ))}
            </div>
          )}
        </section>
        {/* News Section */}
        <section className="w-full px-margin-mobile py-stack-lg bg-surface-container-low">
          <h2 className="text-xl font-bold text-primary mb-stack-md">Berita Terkini</h2>
          <div className="flex flex-col gap-stack-md">
            {(!latestArticles || latestArticles.length === 0) ? (
              <p className="font-body-md text-body-md text-on-surface-variant">Belum ada berita.</p>
            ) : (
              latestArticles.map((news) => (
                <article key={news.id} className="bg-surface rounded-xl p-stack-md shadow-sm border border-outline-variant flex gap-4 items-start active:translate-y-1 transition-transform">
                  <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0 bg-surface-variant relative">
                    {news.thumbnailUrl ? (
                      <Image alt={news.title} className="object-cover" src={news.thumbnailUrl} fill sizes="96px" />
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <ScrollText className="w-8 h-8 text-outline" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Calendar className="text-sm text-secondary w-4 h-4" />
                      <span className="font-label-lg text-label-lg text-outline">{formatArticleDate(news.createdAt)}</span>
                    </div>
                    <h3 className="font-body-lg text-body-lg font-bold text-on-surface mb-unit line-clamp-2 leading-tight">{news.title}</h3>
                    <Link className="font-label-lg text-label-lg text-primary hover:underline" href={`/article/${news.slug}`}>Baca Selengkapnya</Link>
                  </div>
                </article>
              ))
            )}
          </div>
          <div className="mt-stack-lg w-full">
            <Link href="/article" className="w-full min-h-14 bg-primary text-on-primary font-button-text text-button-text rounded-full flex items-center justify-center gap-2 active:translate-y-1 transition-transform shadow-sm">
              Lihat Semua Berita <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
      <footer className="w-full py-stack-lg px-margin-mobile grid grid-cols-1 gap-gutter bg-surface-container-highest border-t-2 border-primary">
        <div>
          <div className="font-headline-md text-headline-md font-bold text-primary mb-stack-sm">Desa Tumbrep</div>
          <p className="font-body-md text-body-md text-on-surface mb-stack-md">Pemerintah Desa Tumbrep. Melayani dengan Amanah.</p>
          <p className="font-label-lg text-label-lg text-on-surface-variant">© 2024 Pemerintah Desa Tumbrep.</p>
        </div>
        <div className="flex flex-col gap-unit">
          <Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary underline transition-all duration-200" href="#">Jam Operasional: 08:00 - 16:00</Link>
          {/* <Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary underline transition-all duration-200" href="#">Lokasi Kantor</Link>
          <Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary underline transition-all duration-200" href="#">Kontak Darurat</Link> */}
          <Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary underline transition-all duration-200" href="/map">Peta Desa</Link>
        </div>
      </footer>
    </div>
  );
}
