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

function uploadStream(buffer, upload) {
    return new Promise((resolve, reject) => {
        const stream = upload((error, result) => {
            if (error) reject(error);
            else resolve(result);
        });

        stream.end(buffer);
    });
}

export async function imageUpload(file, folder = 'tienda-informatica') {
    const buffer = Buffer.from(await file.arrayBuffer());

    try {
        const result = await uploadStream(buffer, (callback) =>
            cloudinary.uploader.upload_stream(
                {
                    invalidate: true,
                    asset_folder: folder,
                    public_id: path.parse(file.name).name,
                    width: 512,
                    aspect_ratio: "1.0",
                    crop: "fill",
                    gravity: "center",
                },
                callback
            )
        );

        return result.secure_url;
    } catch (error) {
        console.error('Subida firmada fallida:', error?.message ?? error);
    }

    const preset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;
    if (!preset) return null;

    try {
        const result = await uploadStream(buffer, (callback) =>
            cloudinary.uploader.unsigned_upload_stream(
                preset,
                { folder },
                callback
            )
        );

        return result.secure_url;
    } catch (error) {
        console.error('Subida con upload preset fallida:', error?.message ?? error);
        return null;
    }
}