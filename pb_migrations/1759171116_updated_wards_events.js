/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_3479605251")

  // remove field
  collection.fields.removeById("text2238608070")

  // remove field
  collection.fields.removeById("text1495156670")

  // add field
  collection.fields.addAt(5, new Field({
    "hidden": false,
    "id": "json2238608070",
    "maxSize": 0,
    "name": "old_data",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "json"
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_3479605251")

  // add field
  collection.fields.addAt(3, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "text2238608070",
    "max": 0,
    "min": 0,
    "name": "old_data",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(4, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "text1495156670",
    "max": 0,
    "min": 0,
    "name": "new_data",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // remove field
  collection.fields.removeById("json2238608070")

  return app.save(collection)
})
