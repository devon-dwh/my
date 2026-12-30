import { jsonResponse, optionsResponse } from "../../_shared/shortlinks";

interface CfProperties {
  country?: string;
  region?: string;
  city?: string;
  postalCode?: string;
  latitude?: string;
  longitude?: string;
  timezone?: string;
  asn?: number;
  asOrganization?: string;
  colo?: string;
  httpProtocol?: string;
  tlsVersion?: string;
  continent?: string;
}

export const onRequestOptions: PagesFunction = async () => optionsResponse();

export const onRequestGet: PagesFunction = async ({ request }) => {
  const cf = ((request as Request & { cf?: CfProperties }).cf || {}) as CfProperties;
  const ip =
    request.headers.get("CF-Connecting-IP") ||
    request.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() ||
    "";

  const lat = Number(cf.latitude || request.headers.get("CF-Latitude") || 0);
  const lon = Number(cf.longitude || request.headers.get("CF-Longitude") || 0);

  return jsonResponse({
    success: true,
    data: {
      ip,
      country: cf.country || request.headers.get("CF-IPCountry") || "",
      region: cf.region || request.headers.get("CF-Region") || "",
      city: cf.city || request.headers.get("CF-IPCity") || "",
      postalCode: cf.postalCode || "",
      latitude: Number.isFinite(lat) && lat !== 0 ? lat : null,
      longitude: Number.isFinite(lon) && lon !== 0 ? lon : null,
      timezone: cf.timezone || "",
      asn: typeof cf.asn === "number" ? cf.asn : null,
      asOrganization: cf.asOrganization || "",
      colo: cf.colo || "",
      httpProtocol: cf.httpProtocol || "",
      tlsVersion: cf.tlsVersion || "",
      continent: cf.continent || "",
      serverTime: new Date().toISOString(),
    },
  });
};
