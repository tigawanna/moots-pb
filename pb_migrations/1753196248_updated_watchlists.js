/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_4028285301")

  // update collection data
  unmarshal({
    "listRule": "@request.auth.id != \"\""
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_4028285301")

  // update collection data
  unmarshal({
    "listRule": "@request.auth.id =\"u\""
  }, collection)

  return app.save(collection)
})
