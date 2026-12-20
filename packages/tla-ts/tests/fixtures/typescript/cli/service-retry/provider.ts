import { request } from "tla-ts:io";

const keys = new Set<string>();
let charges = 0;

export const charge = (key: string) =>
  request(
    `charge ${key}`,
    () => {
      if (keys.has(key)) return;
      keys.add(key);
      charges += 1;
    },
    { canTimeOut: true },
  );

export const getCharges = () => charges;
