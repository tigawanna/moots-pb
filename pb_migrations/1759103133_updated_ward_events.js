/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_3479605251")

  // update collection data
  unmarshal({
    "name": "wards_events"
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_3479605251")

  // update collection data
  unmarshal({
    "name": "ward_events"
  }, collection)

  return app.save(collection)
})
