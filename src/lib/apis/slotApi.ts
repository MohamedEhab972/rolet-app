import { ApiResponse, Coin, Gift } from "../Types/slotTypes";

// const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export async function fetchCoins(): Promise<Coin[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/coins`, {
      cache: "no-store",
    });
    const data: ApiResponse<Coin> = await res.json();

    return data.data;
  } catch (error) {
    console.error("Error fetching coins:", error);
    return [];
  }
}

export async function fetchGifts(): Promise<Gift[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/gifts`, {
      cache: "no-store",
    });
    const data: ApiResponse<Gift> = await res.json();
    return data.data;
  } catch (error) {
    console.error("Error fetching gifts:", error);
    return [];
  }
}
