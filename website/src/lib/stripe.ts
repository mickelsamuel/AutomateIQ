import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  typescript: true,
});

/**
 * Map plan names to Stripe Price IDs.
 * Replace the placeholder values with your actual Stripe Price IDs
 * from the Stripe Dashboard → Products → each product → Price ID (starts with price_).
 */
export const PRICE_IDS: Record<string, string> = {
  starter: process.env.STRIPE_PRICE_STARTER || "",
  professional: process.env.STRIPE_PRICE_PROFESSIONAL || "",
  enterprise: process.env.STRIPE_PRICE_ENTERPRISE || "",
};
