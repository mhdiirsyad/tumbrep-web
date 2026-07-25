import { ArrowRight, Building2, Calendar, ChartColumn, Eye, Flag, GraduationCap, HandCoins, MountainSnow, ScrollText, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getPublicArticles } from "@/lib/actions/article.action";
import { getLatestStatistics } from "@/lib/actions/statistic.action";
import { formatArticleDate } from "@/components/app/article-card";

/** Icon per kategori statistik — fallback ChartColumn */
const STATISTIC_ICONS: Record<string, React.ReactNode> = {
  penduduk: <Users className="text-primary mb-unit w-8 h-8" />,
  wilayah: <MountainSnow className="text-secondary mb-unit w-8 h-8" />,
  fasilitas: <Building2 className="text-primary-container mb-unit w-8 h-8" />,
  ekonomi: <HandCoins className="text-secondary mb-unit w-8 h-8" />,
  pendidikan: <GraduationCap className="text-primary mb-unit w-8 h-8" />,
}

export default async function Home() {
  const [{ data: latestArticles }, { data: statistics }] = await Promise.all([
    getPublicArticles(3),
    getLatestStatistics(),
  ])
  const statisticYear = statistics?.[0]?.year
  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans dark:bg-black bg-primary">
      <main className="flex flex-1 w-full max-w-3xl flex-col justify-between items-center dark:bg-black sm:items-start">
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
            <h1 className="text-on-primary text-3xl mb-stack-sm drop-shadow-md">Selamat Datang di Desa Sejahtera</h1>
            <p className="text-lg text-surface-container-low drop-shadow-sm">Membangun masyarakat yang rukun, mandiri, dan berwawasan lingkungan.</p>
          </div>
        </section>
        {/* About Section */}
        <section className="w-full px-margin-mobile py-stack-lg bg-surface">
          <div className="flex items-center gap-3 mb-stack-md">
            <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container">
              <ScrollText className="text-primary-fixed-dim w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-primary">Tentang Kami</h2>
          </div>
          <div className="bg-surface-container-low rounded-xl p-stack-md shadow-sm border border-outline-variant">
            <p className="font-body-md text-body-md text-on-surface-variant mb-stack-md">
              Desa Sejahtera didirikan pada tahun 1950, berawal dari pemukiman petani lokal yang tangguh. Kami berkomitmen menjaga warisan leluhur sambil terus berinovasi untuk kemajuan bersama.
            </p>
            <div className="space-y-stack-sm">
              <div className="flex gap-3 items-start">
                <Eye className="text-secondary w-8 h-8" />
                <div>
                  <strong className="text-lg text-on-surface block">Visi</strong>
                  <span className="text-md text-on-surface-variant">Menjadi desa mandiri pangan dan pariwisata yang berkelanjutan.</span>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <Flag className="text-secondary w-8 h-8" />
                <div>
                  <strong className="font-label-lg text-label-lg text-on-surface block">Misi</strong>
                  <span className="font-body-md text-body-md text-on-surface-variant">Meningkatkan kualitas SDM, memajukan BUMDes, dan melestarikan budaya gotong royong.</span>
                </div>
              </div>
            </div>
          </div>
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
                  className={`bg-surface rounded-xl p-stack-md text-center shadow-sm border border-outline-variant flex flex-col items-center justify-center ${
                    statistics.length % 2 !== 0 && index === statistics.length - 1 ? 'col-span-2' : ''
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
        {/* Potensial Section */}
        <section className="w-full px-margin-mobile py-stack-lg bg-surface">
          <div className="flex items-center justify-between mb-stack-md">
            <h2 className="text-2xl font-bold text-primary">Potensi Desa</h2>
            <Link className="lg text-secondary hover:underline flex items-center" href="/tour">
              Lihat Semua <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          <div className="flex overflow-x-auto gap-stack-md pb-stack-md snap-x snap-mandatory -mx-margin-mobile px-margin-mobile scrollbar-none">
            {/* <!-- Card 1 --> */}
            <div className="min-w-70 snap-center bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant overflow-hidden shrink-0">
              <div className="h-40 w-full bg-surface-container relative">
                <Image alt="Kerajinan Tenun" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkaE5oJ39yjHUv3zqLmFfpVXBQg68XU-E-vzmlPprp63xbzk0k391LBQQ1qKd_b8mkZGZWJqiXlfRmmlUj8BZqcDr1OL-N4UmPfcs3CXfxfZ_n93oo7AsViAh1UmKu1cJgqpfBTa1eK3sRf_Orn2pN0gDT839KEB8gYHfTWkrgpLiZAxy5_HQRu3AOkb1N2kuTopohK7wvuszYAdO3R8vzBFodJwzVhzmxvBBRZWBH0hmFV6BsgooDfoQ_ODkltRdliXFzU6e4YRw" 
                width={300} height={160} />
                <div className="absolute top-2 right-2 bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-lg">Produk Unggulan</div>
              </div>
              <div className="p-stack-md">
                <h3 className="text-lg font-bold text-on-surface mb-unit">Kerajinan Tenun Lokal</h3>
                <p className="text-[14px] text-on-surface-variant line-clamp-2">Produk tenun khas desa yang dibuat secara tradisional oleh ibu-ibu PKK, diminati hingga luar kota.</p>
              </div>
            </div>
            {/* <!-- Card 2 --> */}
            <div className="min-w-70 snap-center bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant overflow-hidden shrink-0">
              <div className="h-40 w-full bg-surface-container relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFdPLhwiU5dGkPglz-M6HczEoeyFFd9h-gR0DBWjBxMqPPEh3Q3G2ihfeNIBfOLoNHPvw7a21ekMOsoeGmqQ8fMREwK5Wxlq1UiQAxunFxhvtwVSRMDEjpfkedZbVBJHGoOx29uEgkXSuEHdVqPv0yKqpcJhJzdctFKA9v7Zn4H4aXskETvw-l950hOrnMzAuuNNy0LBF10DiTo1-W7YV2zO3ekru9dh4TH0_FlrmJr6TNXR_EQhCbOdhmuiele7F6Ry6g7CgSQnc" 
                alt="Air Terjun" width={300} height={160} sizes="100vw" className="w-full h-full object-cover" />
                <div className="absolute top-2 right-2 bg-primary-container text-on-primary-container px-3 py-1 rounded-full text-lg">Wisata</div>
              </div>
              <div className="p-stack-md">
                <h3 className="text-lg font-bold text-on-surface mb-unit">Air Terjun Banyu Bening</h3>
                <p className="text-[14px] text-on-surface-variant line-clamp-2">Destinasi wisata alam yang sejuk dan asri, cocok untuk rekreasi keluarga di akhir pekan.</p>
              </div>
            </div>
          </div>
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
          <div className="font-headline-md text-headline-md font-bold text-primary mb-stack-sm">Desa Sejahtera</div>
          <p className="font-body-md text-body-md text-on-surface mb-stack-md">Pemerintah Desa Sejahtera. Melayani dengan Amanah.</p>
          <p className="font-label-lg text-label-lg text-on-surface-variant">© 2024 Pemerintah Desa Sejahtera.</p>
        </div>
        <div className="flex flex-col gap-unit">
          <Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary underline transition-all duration-200" href="#">Jam Operasional: 08:00 - 16:00</Link>
          <Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary underline transition-all duration-200" href="#">Lokasi Kantor</Link>
          <Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary underline transition-all duration-200" href="#">Kontak Darurat</Link>
          <Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary underline transition-all duration-200" href="#">Peta Desa</Link>
        </div>
      </footer>
    </div>
  );
}
