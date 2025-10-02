/// <reference path="../pb_data/types.d.ts" />

/**
 * TMDB Discover Movies Route
 * 
 * GET /api/tmdb/discover/movies - Discover movies with filters
 */

/**
 * GET /api/tmdb/discover/movies
 * 
 * Discover movies using TMDB's discover endpoint with various filtering options.
 * 
 * @route GET /api/tmdb/discover/movies
 * @param {string} [sort_by=popularity.desc] - Sort results by specified field
 * @param {number} [page=1] - Page number for pagination
 * @param {string} [with_genres] - Comma-separated genre IDs
 * @param {string} [year] - Release year
 * @param {string} [primary_release_year] - Primary release year
 * @param {number} [vote_average.gte] - Minimum vote average
 * @param {number} [vote_count.gte] - Minimum vote count
 * @param {string} [with_cast] - Comma-separated person IDs for cast
 * @param {string} [with_crew] - Comma-separated person IDs for crew
 * @param {string} [with_companies] - Comma-separated company IDs
 * @param {string} [with_keywords] - Comma-separated keyword IDs
 * @returns {Object} TMDB discover movies response
 */
routerAdd("GET", "/api/tmdb/discover/movies", (e) => {
    $app.logger().info("TMDB Discover Movies Request", "query", e.request.url.query().encode())
    
    // Load TMDB utilities
    const tmdbUtils = require(`${__hooks}/tmdb-utils.js`)
    
    try {
        // Define allowed parameters for movie discovery
        const allowedParams = [
            'sort_by', 'page', 'with_genres', 'year', 'primary_release_year',
            'vote_average.gte', 'vote_count.gte', 'with_cast', 'with_crew',
            'with_companies', 'with_keywords', 'include_adult', 'include_video',
            'language', 'region', 'release_date.gte', 'release_date.lte',
            'with_release_type', 'certification_country', 'certification',
            'certification.lte', 'with_original_language', 'without_genres',
            'without_keywords', 'without_companies', 'vote_average.lte',
            'vote_count.lte', 'with_runtime.gte', 'with_runtime.lte'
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
        const data = tmdbUtils.makeTmdbRequest('/discover/movie', sanitizedParams)
        
        $app.logger().info("TMDB Discover Movies Success", "total_results", data.total_results)
        
        return e.json(200, data)
        
    } catch (err) {
        $app.logger().error("TMDB Discover Movies Error", "error", err.message)
        
        if (err.message.includes("TMDB API error")) {
            throw new BadRequestError(err.message)
        }
        
        throw new InternalServerError("Failed to discover movies: " + err.message)
    }
// }, )
}, $apis.requireAuth())
