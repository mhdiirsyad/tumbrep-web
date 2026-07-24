/**
 * Ubah judul jadi slug URL-friendly
 * "Musyawarah Desa 2025!" -> "musyawarah-desa-2025"
 */
export function slugify(text: string): string {
    return text
        .toLowerCase()
        .trim()
        .normalize('NFKD')                 // pisahkan huruf beraksen
        .replace(/[\u0300-\u036f]/g, '')   // buang tanda aksen
        .replace(/[^a-z0-9\s-]/g, '')      // buang karakter non-alfanumerik
        .replace(/[\s_]+/g, '-')           // spasi/underscore -> strip
        .replace(/-+/g, '-')               // strip ganda -> satu
        .replace(/^-|-$/g, '')             // buang strip di ujung
}
