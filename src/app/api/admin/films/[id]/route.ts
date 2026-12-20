import { itemRoutes } from "@/lib/api/crud"
import { listFilms, getFilm, createFilm, updateFilm, deleteFilm } from "@/lib/services/films"

export const { GET, PUT, DELETE } = itemRoutes({ list: listFilms, get: getFilm, create: createFilm, update: updateFilm, remove: deleteFilm }, "Film")
