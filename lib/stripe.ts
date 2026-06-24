import Stripe from "stripe";

const stripeKey = process.env.STRIPE_SECRET_KEY || "";

export const stripe = stripeKey
  ? new Stripe(stripeKey, {
      apiVersion: "2026-05-27.dahlia" as any,
    })
  : null;