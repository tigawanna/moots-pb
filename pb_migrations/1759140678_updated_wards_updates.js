/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_1255410627")

  // add field
  collection.fields.addAt(5, new Field({
    "hidden": false,
    "id": "bool680887727",
    "name": "ready",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "bool"
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_1255410627")

  // remove field
  collection.fields.removeById("bool680887727")

  return app.save(collection)
})
