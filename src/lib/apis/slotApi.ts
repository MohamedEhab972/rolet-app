import { ApiResponse, Coin, Gift } from "../Types/slotTypes";

type FetchOptions = RequestInit & {
  next?: { revalidate?: number };
};

// const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export async function fetchCoins(options: FetchOptions = {}): Promise<Coin[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/coins`, {
      cache: "no-store",
      ...options,
    });
    const data: ApiResponse<Coin> = await res.json();

    return data.data;
  } catch (error) {
    console.error("Error fetching coins:", error);
    return [];
  }
}

export async function fetchGifts(options: FetchOptions = {}): Promise<Gift[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/gifts`, {
      cache: "force-cache",
      next: { revalidate: 300 },
      ...options,
    });
    const data: ApiResponse<Gift> = await res.json();
    return data.data;
  } catch (error) {
    console.error("Error fetching gifts:", error);
    return [];
  }
}
