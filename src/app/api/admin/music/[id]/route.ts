import { itemRoutes } from "@/lib/api/crud"
import { listMusic, getMusic, createMusic, updateMusic, deleteMusic } from "@/lib/services/music"

export const { GET, PUT, DELETE } = itemRoutes({ list: listMusic, get: getMusic, create: createMusic, update: updateMusic, remove: deleteMusic }, "Track")
