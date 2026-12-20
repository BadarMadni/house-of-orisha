import { collectionRoutes } from "@/lib/api/crud"
import { listFilms, getFilm, createFilm, updateFilm, deleteFilm } from "@/lib/services/films"

export const { GET, POST } = collectionRoutes({ list: listFilms, get: getFilm, create: createFilm, update: updateFilm, remove: deleteFilm })
