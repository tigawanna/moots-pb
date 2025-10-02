/// <reference path="../pb_data/types.d.ts" />

routerAdd("GET", "/api/wards/pull", (e) => {
    // const contentType = e.pathParam("type")
    // const contentId = e.pathParam("id")
    const urlQuery = e.request.url.query()
    const fromVersion = urlQuery.get('fromVersion')
    // retrieve multiple paginated "articles" records by a string filter expression
    // (NB! use "{:placeholder}" to safely bind untrusted user input parameters)
    let records = $app.findRecordsByFilter(
        "wards_updates",                                    // collection
        "ready = true && version > {:fromVersion}", // filter
        "-version",                                   // sort
        50,                                            // limit
        0,                                             // offset
        { "fromVersion": fromVersion },                        // optional filter params
    )
    // $app.logger().info("Pulling ward updates", "type", contentType, "id", contentId)
    return e.json(200, records)
})

routerAdd("GET", "/api/wards/check_updates", (e) => {
let record = new Record();
    try {
        $app.recordQuery("wards_updates")
            .andWhere($dbx.hashExp({ "ready": true }))
            .orderBy("version DESC")
            .select(["version"])
            .limit(1)
            .one(record)
        // $app.logger().info("Pulling ward updates", "type", contentType, "id", contentId)
        return e.json(200, record)
    } catch (error) {
        return e.json(200, {})
    }

})

