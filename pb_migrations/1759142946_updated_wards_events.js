/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_3479605251")

  // remove field
  collection.fields.removeById("select1829963809")

  // remove field
  collection.fields.removeById("text1779048775")

  // remove field
  collection.fields.removeById("select3548482499")

  // remove field
  collection.fields.removeById("number4275394890")

  // remove field
  collection.fields.removeById("text132003481")

  // remove field
  collection.fields.removeById("text737763667")

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_3479605251")

  // add field
  collection.fields.addAt(1, new Field({
    "hidden": false,
    "id": "select1829963809",
    "maxSelect": 0,
    "name": "event_source",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "select",
    "values": [
      "REPLAY",
      "TRIGGER"
    ]
  }))

  // add field
  collection.fields.addAt(4, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "text1779048775",
    "max": 0,
    "min": 0,
    "name": "ward_code",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(7, new Field({
    "hidden": false,
    "id": "select3548482499",
    "maxSelect": 0,
    "name": "sync_status",
    "presentable": false,
    "required": true,
    "system": false,
    "type": "select",
    "values": [
      "PENDING",
      "SYNCED",
      "FAILED"
    ]
  }))

  // add field
  collection.fields.addAt(8, new Field({
    "hidden": false,
    "id": "number4275394890",
    "max": null,
    "min": null,
    "name": "sync_attempts",
    "onlyInt": false,
    "presentable": false,
    "required": true,
    "system": false,
    "type": "number"
  }))

  // add field
  collection.fields.addAt(9, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "text132003481",
    "max": 0,
    "min": 0,
    "name": "last_sync_attempt",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(10, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "text737763667",
    "max": 0,
    "min": 0,
    "name": "error_message",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  return app.save(collection)
})
