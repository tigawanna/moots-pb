/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_4028285301")

  // update collection data
  unmarshal({
    "name": "watchlist"
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_4028285301")

  // update collection data
  unmarshal({
    "name": "watchList"
  }, collection)

  return app.save(collection)
})
