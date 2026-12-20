import { itemRoutes } from "@/lib/api/crud"
import { listBooks, getBook, createBook, updateBook, deleteBook } from "@/lib/services/books"

export const { GET, PUT, DELETE } = itemRoutes({ list: listBooks, get: getBook, create: createBook, update: updateBook, remove: deleteBook }, "Book")
