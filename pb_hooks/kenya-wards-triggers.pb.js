/// <reference path="../pb_data/types.d.ts" />

onRecordUpdate((e) => {
    if (e.record.getBool("approved")) {
        const wardId = e.record.getInt("ward_id")
        const eventType = e.record.getString("event_type")
        // $app.logger().info("Ward event", "type", eventType, "id", wardId)
        let oldData = new DynamicModel({
            id: -1,
            ward: "",
            ward_code: "",
            county: "",
            county_code: -1,
            sub_county: "",
            constituency: "",
            constituency_code: -1,
            min_x: -1,
            min_y: -1,
            max_x: -1,
            max_y: -1,
            geom: "",
        })
        e.record.unmarshalJSONField("old_data", oldData)       
        
        let newData = new DynamicModel({
            id: -1,
            ward: "",
            ward_code: "",
            county: "",
            county_code: -1,
            sub_county: "",
            constituency: "",
            constituency_code: -1,
            min_x: -1,
            min_y: -1,
            max_x: -1,
            max_y: -1,
            geom: "",
        })
        e.record.unmarshalJSONField("new_data", newData)
        
        // Calculate only changed fields
        let diff = {}
        for (let key in newData) {
            if (newData[key] !== oldData[key]) {
                diff[key] = newData[key]
            }
        }
        let updateRecord = new Record()
        try {
            $app.recordQuery("wards_updates")
                .andWhere($dbx.hashExp({ "ready": false }))
                .orderBy("version DESC")
                .limit(1)
                .one(updateRecord)
            
            let existingData = new DynamicModel({
                changes:[]
            })
            updateRecord.unmarshalJSONField("data", existingData)
            
            // Check for duplicate
            let isDuplicate = existingData.changes.some(change => 
                change.ward_id === wardId && 
                JSON.stringify(change.data) === JSON.stringify(diff)
            )
            
            if (!isDuplicate) {
                existingData.changes.push({
                    event_type: eventType,
                    ward_id: wardId,
                    data: diff,
                    timestamp: new Date().toISOString()
                })
            }
            
            updateRecord.set("data", existingData)
            $app.save(updateRecord)
            
        } catch (error) {
            let collection = $app.findCollectionByNameOrId("wards_updates")
            let newRecord = new Record(collection)
            let existingData = new DynamicModel({
                changes: []
            })

            existingData.changes.push({
                event_type: eventType,
                ward_id: wardId,
                data: diff,
                timestamp: new Date().toISOString()
            })
            
            newRecord.set("version", 1)
            newRecord.set("data", existingData)
            newRecord.set("ready", false)
            newRecord.set("description", `Ward event: ${eventType} for ward ${wardId}`)
            
            $app.save(newRecord)
        }
    }
    
    e.next()
}, "wards_events")
