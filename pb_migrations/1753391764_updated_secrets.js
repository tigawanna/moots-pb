/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_1516307710")

  // update collection data
  unmarshal({
    "name": "_secrets"
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_1516307710")

  // update collection data
  unmarshal({
    "name": "secrets"
  }, collection)

  return app.save(collection)
})
