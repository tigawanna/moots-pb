/// <reference path="../pb_data/types.d.ts" />

/**
 * TMDB Discover TV Shows Route
 * 
 * GET /api/tmdb/discover/tv - Discover TV shows with filters
 */

/**
 * GET /api/tmdb/discover/tv
 * 
 * Discover TV shows using TMDB's discover endpoint with various filtering options.
 * 
 * @route GET /api/tmdb/discover/tv
 * @param {string} [sort_by=popularity.desc] - Sort results by specified field
 * @param {number} [page=1] - Page number for pagination
 * @param {string} [with_genres] - Comma-separated genre IDs
 * @param {string} [first_air_date_year] - First air date year
 * @param {number} [vote_average.gte] - Minimum vote average
 * @param {number} [vote_count.gte] - Minimum vote count
 * @param {string} [with_networks] - Comma-separated network IDs
 * @param {string} [with_companies] - Comma-separated company IDs
 * @param {string} [with_keywords] - Comma-separated keyword IDs
 * @returns {Object} TMDB discover TV shows response
 */
routerAdd("GET", "/api/tmdb/discover/tv", (e) => {
    $app.logger().info("TMDB Discover TV Request", "query", e.request.url.query().encode())
    
    // Load TMDB utilities
    const tmdbUtils = require(`${__hooks}/tmdb-utils.js`)
    
    try {
        // Define allowed parameters for TV discovery
        const allowedParams = [
            'sort_by', 'page', 'with_genres', 'first_air_date_year',
            'vote_average.gte', 'vote_count.gte', 'with_networks',
            'with_companies', 'with_keywords', 'include_null_first_air_dates',
            'language', 'timezone', 'first_air_date.gte', 'first_air_date.lte',
            'with_original_language', 'without_genres', 'without_keywords',
            'without_companies', 'vote_average.lte', 'vote_count.lte',
            'with_runtime.gte', 'with_runtime.lte', 'screened_theatrically',
            'with_status', 'with_type'
        ]
        
        // Get and sanitize query parameters
        const queryParams = {}
        const urlQuery = e.request.url.query()
        allowedParams.forEach(param => {
            const value = urlQuery.get(param)
            if (value) {
                queryParams[param] = value
            }
        })
        
        // Set defaults
        if (!queryParams.page) queryParams.page = '1'
        if (!queryParams.sort_by) queryParams.sort_by = 'popularity.desc'
        
        const sanitizedParams = tmdbUtils.sanitizeParams(queryParams, allowedParams)
        
        // Make request to TMDB API
        const data = tmdbUtils.makeTmdbRequest('/discover/tv', sanitizedParams)
        
        $app.logger().info("TMDB Discover TV Success", "total_results", data.total_results)
        
        return e.json(200, data)
        
    } catch (err) {
        $app.logger().error("TMDB Discover TV Error", "error", err.message)
        
        if (err.message.includes("TMDB API error")) {
            throw new BadRequestError(err.message)
        }
        
        throw new InternalServerError("Failed to discover TV shows: " + err.message)
    }
// }, )
}, $apis.requireAuth())
