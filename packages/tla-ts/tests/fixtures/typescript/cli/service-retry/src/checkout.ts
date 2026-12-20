import { charge, getCharges } from "../provider.ts";

export const checkout = async (orderId: "order_1") => {
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      await charge(`${orderId} attempt ${attempt}`);
      return "paid";
    } catch {}
  }
  return "failed";
};

export const chargesOnce = () => getCharges() <= 1;
