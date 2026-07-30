// plan-response.dto.ts
export class OfferResponse {
  id!: number;
  name!: string;
  description!: string;
  discount_type!: number;      // 1: Percentage, 2: Fixed Amount
  discount_value!: number;
  applicable_duration_ids!: number[];
  applicable_device_codes!: number[] | null;
  start_date!: Date | null;
  end_date!: Date | null;
  conflict_handle_discount!: number; // 1: Highest, 2: Lowest, 3: Newest, 4: Oldest, 5: Stack
}

export class PlanResponse {
  id!: number;
  platform_id!: number;
  name!: string;
  slug!: string;
  description!: string;
  monthly_price!: number;
  features!: {
    id: number;
    name: string;
    description: string;
    units: string;
  }[];
  durations!: {
    id: number;
    duration_days: number;
    display_name: string;
    description: string;
  }[];
  offers!: OfferResponse[];
  best_offer?: OfferResponse;  // highest discount (value) after conflict resolution
}