import { ToggleAscDesc } from "../components/generic-table.component/generic-table.component";
export interface FilterDTO {
  search: string | null;
  enabled: boolean | null;
  orderBy?: string | null;
  orderDesc?: boolean;
}