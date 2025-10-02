/// <reference path="../pb_data/types.d.ts" />

/**
 * TMDB Details Route
 * 
 * GET /api/tmdb/details/:type/:id - Get detailed information about a movie or TV show
 */

/**
 * GET /api/tmdb/details/:type/:id
 * 
 * Get detailed information about a specific movie or TV show.
 * 
 * @route GET /api/tmdb/details/:type/:id
 * @param {string} type - Content type: "movie" or "tv"
 * @param {string} id - TMDB ID of the content
 * @param {string} [language=en-US] - Language for results
 * @param {string} [append_to_response] - Additional data to append (e.g., "credits,videos,images")
 * @returns {Object} TMDB content details response
 */
routerAdd("GET", "/api/tmdb/details/:type/:id", (e) => {
    const contentType = e.pathParam("type")
    const contentId = e.pathParam("id")
    
    $app.logger().info("TMDB Details Request", "type", contentType, "id", contentId)
    
    // Load TMDB utilities
    const tmdbUtils = require(`${__hooks}/tmdb-utils.js`)
    
    try {
        // Validate content type
        if (contentType !== 'movie' && contentType !== 'tv') {
            throw new BadRequestError("Content type must be 'movie' or 'tv'")
        }
        
        // Validate content ID
        if (!contentId || !/^\d+$/.test(contentId)) {
            throw new BadRequestError("Content ID must be a valid number")
        }
        
        const urlQuery = e.request.url.query()
        
        // Define allowed parameters for details
        const allowedParams = ['language', 'append_to_response']
        
        // Get and sanitize query parameters
        const queryParams = {}
        allowedParams.forEach(param => {
            const value = urlQuery.get(param)
            if (value) {
                queryParams[param] = value
            }
        })
        
        // Set defaults
        if (!queryParams.language) queryParams.language = 'en-US'
        
        const sanitizedParams = tmdbUtils.sanitizeParams(queryParams, allowedParams)
        
        // Build endpoint based on content type
        const endpoint = `/${contentType}/${contentId}`
        
        // Make request to TMDB API
        const data = tmdbUtils.makeTmdbRequest(endpoint, sanitizedParams)
        
        $app.logger().info("TMDB Details Success", "type", contentType, "id", contentId, "title", data.title || data.name)
        
        return e.json(200, data)
        
    } catch (err) {
        $app.logger().error("TMDB Details Error", "type", contentType, "id", contentId, "error", err.message)
        
        if (err instanceof ApiError) {
            throw err
        }
        
        if (err.message.includes("TMDB API error")) {
            // Check if it's a 404 error for better user experience
            if (err.message.includes("(404)")) {
                throw new NotFoundError(`${contentType} with ID ${contentId} not found`)
            }
            throw new BadRequestError(err.message)
        }
        
        throw new InternalServerError(`Failed to get ${contentType} details: ` + err.message)
    }
}, $apis.requireAuth())

