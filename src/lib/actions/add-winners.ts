import { Winner } from "@/lib/Types/slotTypes";

export async function addWinners(winners: Winner[]) {
  console.log("send winners payload:", winners);

  try {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/addWinners`;
    console.log("POST to:", url);

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ winners }),
    });

    const text = await response.text();
    let data;
    try {
      data = text ? JSON.parse(text) : null;
    } catch (parseErr) {
      data = text;
    }

    if (!response.ok) {
      console.error("addWinners failed:", response.status, data);
      throw new Error(
        `Failed to add winners: ${response.status} - ${JSON.stringify(data)}`
      );
    }

    console.log("addWinners response:", data);
    return data;
  } catch (error) {
    console.error("❌ Error in addWinners:", error);
    throw error;
  }
}
