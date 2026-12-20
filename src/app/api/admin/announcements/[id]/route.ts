import { itemRoutes } from "@/lib/api/crud"
import { listAnnouncements, getAnnouncement, createAnnouncement, updateAnnouncement, deleteAnnouncement } from "@/lib/services/announcements"

export const { GET, PUT, DELETE } = itemRoutes({ list: listAnnouncements, get: getAnnouncement, create: createAnnouncement, update: updateAnnouncement, remove: deleteAnnouncement }, "Announcement")
