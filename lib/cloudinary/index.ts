import { v2 as cloudinary, UploadApiResponse } from 'cloudinary'

cloudinary.config({
    api_key: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
})

export async function uploadFile(file: File, folder: string='asset_desa') : Promise<UploadApiResponse> {
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream({
            folder,
            format:'webp',
        }, (error, result) => {
            if(error || !result) {
                reject(error || new Error('Gagal mengupload file'))
            } else {
                resolve(result)
            }
        })

        uploadStream.end(buffer)
    })
}