import { baseApi } from "./baseApi";
import type { ApiSuccess } from "@/lib/api/api.types";
export type PortalLocation = {
  id: string;
  name: string;
  code: string;
  isDefault: boolean;
  timezone: string;
};
export type LocationContext = {
  organizationId: string;
  membershipId: string;
  customerId?: string;
  locations: PortalLocation[];
  preferredLocationId: string | null;
  mode: "ALL" | "ASSIGNED";
};
export const locationContextApi = baseApi.injectEndpoints({
  endpoints: (b) => ({
    portalLocationContext: b.query<
      LocationContext,
      { organizationId: string; customerId?: string; userId: string }
    >({
      query: ({ organizationId, customerId }) =>
        `/location-context/${encodeURIComponent(organizationId)}${customerId ? `/customers/${encodeURIComponent(customerId)}` : ""}`,
      transformResponse: (r: ApiSuccess<LocationContext>) => r.data,
      keepUnusedDataFor: 0,
    }),
  }),
});
export const { usePortalLocationContextQuery } = locationContextApi;
