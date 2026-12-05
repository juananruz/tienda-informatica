import { v2 as cloudinary } from 'cloudinary';
import path from 'node:path';

if (!process.env.CLOUDINARY_URL) {
    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME || process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET,
    });
}

export default cloudinary

export async function imageUpload(file, folder = 'tienda-informatica') {
    try {
        const buffer = Buffer.from(await file.arrayBuffer());

        const result = await new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
                {
                    invalidate: true,
                    asset_folder: folder,
                    public_id: path.parse(file.name).name,
                    width: 512,
                    aspect_ratio: "1.0",
                    crop: "fill",
                    gravity: "center",
                },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result);
                }
            );

            stream.end(buffer);
        });

        return result.secure_url;
    } catch (error) {
        console.error(error);
        return null;
    }
}
