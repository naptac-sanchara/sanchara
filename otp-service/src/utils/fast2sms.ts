import axios from "axios";

const FAST2SMS_URL = "https://www.fast2sms.com/dev/bulkV2";

export const sendOTP = async (phoneNumber: string, otp: string) => {
  try {
    const response = await axios.post(
      FAST2SMS_URL,
      {
        route: "q", // quick transactional route
        message: `Your OTP is ${otp}`,
        language: "english",
        numbers: phoneNumber,
      },
      {
        headers: {
          authorization: process.env.FAST2SMS_API_KEY as string,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (error: any) {
    console.error("Error sending SMS:", error.response?.data || error.message);
    throw new Error("Failed to send SMS");
  }
};
