import { collectionRoutes } from "@/lib/api/crud"
import { listAnnouncements, getAnnouncement, createAnnouncement, updateAnnouncement, deleteAnnouncement } from "@/lib/services/announcements"

export const { GET, POST } = collectionRoutes({ list: listAnnouncements, get: getAnnouncement, create: createAnnouncement, update: updateAnnouncement, remove: deleteAnnouncement })
