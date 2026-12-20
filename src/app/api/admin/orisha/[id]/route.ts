import { itemRoutes } from "@/lib/api/crud"
import { listOrisha, getOrisha, createOrisha, updateOrisha, deleteOrisha } from "@/lib/services/orisha"

export const { GET, PUT, DELETE } = itemRoutes({ list: listOrisha, get: getOrisha, create: createOrisha, update: updateOrisha, remove: deleteOrisha }, "Orisha")
