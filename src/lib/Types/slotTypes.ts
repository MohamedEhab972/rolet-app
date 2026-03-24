export interface Coin {
  id: string;
  customer_auto_id: string;
  customer_name: string;
  customer_number: string;
  is_orange: string;
}

export interface Gift {
  id: number;
  name: string;
  image: string;
  start_date: string;
  end_date: string;
  is_orange: string;
}

export interface Winner {
  coin_id: number;
  customer_id: number;
  gift_id: number;
}

export interface ApiResponse<T> {
  status: number;
  message: string;
  data: T[];
}

export interface RamadanCustomer {
  coin_id: string;
  customer_auto_id: string;
  customer_name: string;
  customer_phone: string;
  trans_time: string;
  store_id: string;
}

export interface RamadanCoinsData {
  has_1_coin: RamadanCustomer[];
  has_2_coins: RamadanCustomer[];
  has_3_coins: RamadanCustomer[];
  has_4_coins: RamadanCustomer[];
}

export type ReelState = {
  isSpinning: boolean;
  currentCoinId: string | null;
  done: boolean;
};
