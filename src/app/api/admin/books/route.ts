import { collectionRoutes } from "@/lib/api/crud"
import { listBooks, getBook, createBook, updateBook, deleteBook } from "@/lib/services/books"

export const { GET, POST } = collectionRoutes({ list: listBooks, get: getBook, create: createBook, update: updateBook, remove: deleteBook })
