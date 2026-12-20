import { publicList } from "@/lib/api/public"
import { getRadioSettings } from "@/lib/content/radio"

/** GET /api/radio — HOOR Radio stream settings */
export const { GET } = publicList(getRadioSettings)
