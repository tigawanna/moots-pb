/**
 * TMDB Utilities Module
 * Provides helper functions for TMDB API integration
 */

/**
 * Retrieves TMDB API key from the secrets collection
 * @returns {string} The TMDB API key
 * @throws {Error} If API key is not found or database query fails
 */
function getTmdbApiKey() {
    try {
        const secretResult = new DynamicModel({
            value: ""
        })
        
        $app.db()
            .newQuery("SELECT value FROM _secrets WHERE name = 'tmdb_api_key' LIMIT 1")
            .one(secretResult)
        
        if (!secretResult.value) {
            throw new Error("TMDB API key not found in _secrets collection")
        }
        
        return secretResult.value
    } catch (err) {
        throw new Error(`Failed to retrieve TMDB API key: ${err.message}`)
    }
}

/**
 * Makes a request to the TMDB API
 * @param {string} endpoint - The TMDB API endpoint (without base URL)
 * @param {Object} params - Query parameters to include in the request
 * @param {string} [userAgent="PocketBase-TMDB-Integration"] - User agent string
 * @param {number} [timeout=30] - Request timeout in seconds
 * @returns {Object} The parsed JSON response from TMDB API
 * @throws {Error} If the request fails or returns an error
 */
function makeTmdbRequest(endpoint, params = {}, userAgent = "PocketBase-TMDB-Integration", timeout = 30) {
    const apiKey = getTmdbApiKey()
    const baseUrl = "https://api.themoviedb.org/3"
    
    // Add API key to parameters
    const queryParams = {
        // api_key: apiKey,
        ...params
    }
    
    // Build query string
    const queryString = Object.keys(queryParams)
        .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(queryParams[key])}`)
        .join('&')
    
    const url = `${baseUrl}${endpoint}?${queryString}`
    
    $app.logger().info("TMDB API Request", "url", url)
    
    const response = $http.send({
        url: url,
        method: "GET",
        headers: {
            "User-Agent": userAgent,
            "Accept": "application/json",
            "Authorization":`Bearer ${apiKey}`
        },
        timeout: timeout
    })
    
    if (response.statusCode !== 200) {
        let errorMessage = "TMDB API request failed"
        try {
            const errorData = JSON.parse(response.raw)
            if (errorData.status_message) {
                errorMessage = errorData.status_message
            }
        } catch (parseErr) {
            // Use default error message
        }
        
        throw new Error(`TMDB API error (${response.statusCode}): ${errorMessage}`)
    }
    
    return JSON.parse(response.raw)
}

/**
 * Validates and sanitizes query parameters for TMDB requests
 * @param {Object} params - Raw query parameters
 * @param {Array} allowedParams - List of allowed parameter names
 * @returns {Object} Sanitized parameters
 */
function sanitizeParams(params, allowedParams) {
    const sanitized = {}
    
    allowedParams.forEach(param => {
        if (params[param] !== undefined && params[param] !== null && params[param] !== '') {
            sanitized[param] = params[param]
        }
    })
    
    return sanitized
}

module.exports = {
    getTmdbApiKey,
    makeTmdbRequest,
    sanitizeParams
}
