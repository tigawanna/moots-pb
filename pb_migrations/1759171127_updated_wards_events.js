/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_3479605251")

  // add field
  collection.fields.addAt(6, new Field({
    "hidden": false,
    "id": "json1495156670",
    "maxSize": 0,
    "name": "new_data",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "json"
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_3479605251")

  // remove field
  collection.fields.removeById("json1495156670")

  return app.save(collection)
})
