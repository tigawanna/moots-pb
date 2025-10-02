/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_3479605251")

  // remove field
  collection.fields.removeById("text3646759677")

  // remove field
  collection.fields.removeById("text1128034265")

  // remove field
  collection.fields.removeById("text724990059")

  // remove field
  collection.fields.removeById("editor1843675174")

  // remove field
  collection.fields.removeById("date3042278353")

  // remove field
  collection.fields.removeById("text1587448267")

  // remove field
  collection.fields.removeById("text2580836723")

  // remove field
  collection.fields.removeById("select2063623452")

  // remove field
  collection.fields.removeById("select1655102503")

  // remove field
  collection.fields.removeById("json2238608070")

  // remove field
  collection.fields.removeById("json1495156670")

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
  collection.fields.addAt(3, new Field({
    "hidden": false,
    "id": "number3646759677",
    "max": null,
    "min": null,
    "name": "ward_id",
    "onlyInt": false,
    "presentable": false,
    "required": false,
    "system": false,
    "type": "number"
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
  collection.fields.addAt(5, new Field({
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
  collection.fields.addAt(6, new Field({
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

  // add field
  collection.fields.addAt(11, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "text434858273",
    "max": 0,
    "min": 0,
    "name": "client_id",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // update field
  collection.fields.addAt(2, new Field({
    "hidden": false,
    "id": "select2467634050",
    "maxSelect": 0,
    "name": "event_type",
    "presentable": false,
    "required": true,
    "system": false,
    "type": "select",
    "values": [
      "INSERT",
      "UPDATE",
      "DELETE"
    ]
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_3479605251")

  // add field
  collection.fields.addAt(1, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "text3646759677",
    "max": 0,
    "min": 0,
    "name": "ward_id",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": true,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(2, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "text1128034265",
    "max": 0,
    "min": 0,
    "name": "ward_name",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": true,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(4, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "text724990059",
    "max": 0,
    "min": 0,
    "name": "title",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": true,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(5, new Field({
    "convertURLs": false,
    "hidden": false,
    "id": "editor1843675174",
    "maxSize": 0,
    "name": "description",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "editor"
  }))

  // add field
  collection.fields.addAt(6, new Field({
    "hidden": false,
    "id": "date3042278353",
    "max": "",
    "min": "",
    "name": "event_date",
    "presentable": false,
    "required": true,
    "system": false,
    "type": "date"
  }))

  // add field
  collection.fields.addAt(7, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "text1587448267",
    "max": 0,
    "min": 0,
    "name": "location",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(8, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "text2580836723",
    "max": 0,
    "min": 0,
    "name": "organizer",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(9, new Field({
    "hidden": false,
    "id": "select2063623452",
    "maxSelect": 0,
    "name": "status",
    "presentable": false,
    "required": true,
    "system": false,
    "type": "select",
    "values": [
      "scheduled",
      "ongoing",
      "completed",
      "cancelled"
    ]
  }))

  // add field
  collection.fields.addAt(10, new Field({
    "hidden": false,
    "id": "select1655102503",
    "maxSelect": 0,
    "name": "priority",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "select",
    "values": [
      "low",
      "medium",
      "high",
      "urgent"
    ]
  }))

  // add field
  collection.fields.addAt(11, new Field({
    "hidden": false,
    "id": "json2238608070",
    "maxSize": 0,
    "name": "old_data",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "json"
  }))

  // add field
  collection.fields.addAt(12, new Field({
    "hidden": false,
    "id": "json1495156670",
    "maxSize": 0,
    "name": "new_data",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "json"
  }))

  // remove field
  collection.fields.removeById("select1829963809")

  // remove field
  collection.fields.removeById("number3646759677")

  // remove field
  collection.fields.removeById("text1779048775")

  // remove field
  collection.fields.removeById("text2238608070")

  // remove field
  collection.fields.removeById("text1495156670")

  // remove field
  collection.fields.removeById("select3548482499")

  // remove field
  collection.fields.removeById("number4275394890")

  // remove field
  collection.fields.removeById("text132003481")

  // remove field
  collection.fields.removeById("text737763667")

  // remove field
  collection.fields.removeById("text434858273")

  // update field
  collection.fields.addAt(3, new Field({
    "hidden": false,
    "id": "select2467634050",
    "maxSelect": 0,
    "name": "event_type",
    "presentable": false,
    "required": true,
    "system": false,
    "type": "select",
    "values": [
      "meeting",
      "development",
      "announcement",
      "emergency",
      "election",
      "other"
    ]
  }))

  return app.save(collection)
})
