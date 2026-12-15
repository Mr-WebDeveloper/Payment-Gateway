import Razorpay from 'razorpay';
import { Key } from './config.js';

export const razorpay = new Razorpay({
    key_id: Key.RAZORPAY_KEY_ID,
    key_secret: Key.RAZORPAY_KEY_SECRET
});