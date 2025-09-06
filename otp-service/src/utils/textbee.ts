import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const DEVICE_ID: string = process.env.TEXTBEE_DEVICE_ID || '';
const API_KEY: string = process.env.TEXTBEE_API_KEY || '';

export const sendSMS = async (phone: string, message: string) => {
    const url: string = `https://api.textbee.dev/api/v1/gateway/devices/${DEVICE_ID}/send-sms`;

    const body = {
        recipients: [phone],
        message
    };

    const headers = {
        'x-api-key': API_KEY,
        'Content-Type': 'application/json'
    };

    const response = await axios.post(url, body, { headers });
    console.log('SMS sent response:', response.data);
    return response.data;
};
