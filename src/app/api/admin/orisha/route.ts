import { collectionRoutes } from "@/lib/api/crud"
import { listOrisha, getOrisha, createOrisha, updateOrisha, deleteOrisha } from "@/lib/services/orisha"

export const { GET, POST } = collectionRoutes({ list: listOrisha, get: getOrisha, create: createOrisha, update: updateOrisha, remove: deleteOrisha })
