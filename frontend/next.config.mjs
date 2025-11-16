/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        domains:["cdn-icons-png.flaticon.com",'localhost'],
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'res.cloudinary.com',
            },
            
        ],
    },
};

export default nextConfig;
