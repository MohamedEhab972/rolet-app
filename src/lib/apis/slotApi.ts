import type { ApiResponse, Coin, Gift, RamadanCustomer } from "../Types/slotTypes";

type FetchOptions = RequestInit & {
  next?: { revalidate?: number };
};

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

export async function fetchRamadanCoins(): Promise<RamadanCustomer[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/ramadan-coins`, {
      cache: "no-store",
    });
    const data: { status: number; message: string; data: RamadanCustomer[] } =
      await res.json();
    return data.data ?? [];
  } catch (error) {
    console.error("Error fetching ramadan coins:", error);
    return [];
  }
}
