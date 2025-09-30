import dotenv from 'dotenv';
dotenv.config();


export const BACKEND_URL_V1 = `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1`;
export const GOOGLE_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_API_KEY
