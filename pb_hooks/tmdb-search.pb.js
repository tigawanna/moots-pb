/// <reference path="../pb_data/types.d.ts" />

/**
 * TMDB Search Route
 * 
 * GET /api/tmdb/search - Search movies and TV shows
 */

/**
 * GET /api/tmdb/search
 * 
 * Search for movies, TV shows, and people using TMDB's multi-search endpoint.
 * 
 * @route GET /api/tmdb/search
 * @param {string} query - Search query string (required)
 * @param {number} [page=1] - Page number for pagination
 * @param {boolean} [include_adult=false] - Include adult content
 * @param {string} [language=en-US] - Language for results
 * @param {string} [region] - Region for results
 * @returns {Object} TMDB search results response
 */
routerAdd("GET", "/api/tmdb/search", (e) => {
    $app.logger().info("TMDB Search Request", "query", e.request.url.query().encode())
    
    // Load TMDB utilities
    const tmdbUtils = require(`${__hooks}/tmdb-utils.js`)
    
    try {
        const urlQuery = e.request.url.query()
        const searchQuery = urlQuery.get('query')
        
        if (!searchQuery || searchQuery.trim() === '') {
            throw new BadRequestError("Search query parameter is required")
        }
        
        // Define allowed parameters for search
        const allowedParams = ['query', 'page', 'include_adult', 'language', 'region']
        
        // Get and sanitize query parameters
        const queryParams = {
            query: searchQuery.trim()
        }
        
        allowedParams.slice(1).forEach(param => {
            const value = urlQuery.get(param)
            if (value) {
                queryParams[param] = value
            }
        })
        
        // Set defaults
        if (!queryParams.page) queryParams.page = '1'
        if (!queryParams.language) queryParams.language = 'en-US'
        if (!queryParams.include_adult) queryParams.include_adult = 'false'
        
        const sanitizedParams = tmdbUtils.sanitizeParams(queryParams, allowedParams)
        
        // Make request to TMDB API
        const data = tmdbUtils.makeTmdbRequest('/search/multi', sanitizedParams)
        
        $app.logger().info("TMDB Search Success", "query", searchQuery, "total_results", data.total_results)
        
        return e.json(200, data)
        
    } catch (err) {
        $app.logger().error("TMDB Search Error", "error", err.message)
        
        if (err instanceof ApiError) {
            throw err
        }
        
        if (err.message.includes("TMDB API error")) {
            throw new BadRequestError(err.message)
        }
        
        throw new InternalServerError("Failed to search TMDB: " + err.message)
    }
}, $apis.requireAuth())
