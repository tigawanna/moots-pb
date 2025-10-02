/// <reference path="../pb_data/types.d.ts" />

/**
 * Trakt OAuth Integration Routes
 * 
 * This module provides custom API endpoints for Trakt OAuth token management:
 * - GET /api/trakt/client-id - Retrieves the Trakt OAuth client ID
 * - POST /api/trakt/refresh-token - Refreshes Trakt access tokens
 */

/**
 * GET /api/trakt/client-id
 * 
 * Retrieves the Trakt OAuth client ID from the PocketBase configuration.
 * This endpoint is useful for client applications that need the client ID
 * for initiating OAuth flows.
 * 
 * @route GET /api/trakt/client-id
 * @returns {Object} JSON response containing the client_id
 * @returns {string} returns.client_id - The Trakt OAuth client ID
 * 
 * @example
 * Response:
 * {
 *   "client_id": "c39e1a10dc1a8671224cb9d31899d0325yuuyyugyyguygygy35fca255ea047ddfbe80"
 * }
 */
routerAdd("GET", "/api/trakt/client-id", (e) => {

    $app.logger().info(
        "/trakt/client-id",
        e.request.header.get("Authorization")
    )

    // Load OAuth utilities
    const oauthUtils = require(`${__hooks}/oauth-utils.js`)
    
    try {
        // Get Trakt OAuth configuration
        const traktConfig = oauthUtils.getOAuthProviderConfig("trakt")
        oauthUtils.validateProviderConfig(traktConfig, "trakt")
        
        return e.json(200, { 
            client_id: traktConfig.clientId 
        })
    } catch (err) {
        console.log("Error retrieving Trakt client ID:", err.message)
        throw new InternalServerError("Failed to retrieve Trakt client configuration")
    }
}, $apis.requireAuth() )
// $apis.requireAuth()
/**
 * POST /api/trakt/refresh-token
 * 
 * Refreshes a Trakt access token using a valid refresh token.
 * This endpoint handles the OAuth2 refresh token flow with the Trakt API.
 * 
 * @route POST /api/trakt/refresh-token
 * @middleware requireAuth - Requires user authentication
 * @param {Object} body - Request body containing the refresh token
 * @param {string} body.refresh_token - The Trakt refresh token to exchange
 * @returns {Object} JSON response with new token information
 * @returns {string} returns.access_token - New access token for API requests
 * @returns {string} returns.refresh_token - New or reused refresh token
 * @returns {number} returns.expires_in - Token expiration time in seconds
 * @returns {string} returns.token_type - Token type (typically "Bearer")
 * @returns {string} returns.scope - OAuth scope granted
 * 
 * @throws {BadRequestError} When refresh_token is missing or invalid
 * @throws {InternalServerError} When configuration is missing or API call fails
 * 
 * @example
 * Request:
 * POST /api/trakt/refresh-token
 * Content-Type: application/json
 * Authorization: Bearer <pocketbase_auth_token>
 * 
 * {
 *   "refresh_token": "your_trakt_refresh_token_here"
 * }
 * 
 * Response:
 * {
 *   "access_token": "new_access_token_here",
 *   "refresh_token": "new_or_same_refresh_token",
 *   "expires_in": 7776000,
 *   "token_type": "Bearer",
 *   "scope": ""
 * }
 */
routerAdd("POST", "/api/trakt/refresh-token", (e) => {
    // Load OAuth utilities
    const oauthUtils = require(`${__hooks}/oauth-utils.js`)
    
    // Parse and validate request body
    const requestData = new DynamicModel({
        refresh_token: ""
    })
    
    try {
        e.bindBody(requestData)
    } catch (err) {
        throw new BadRequestError("Invalid request body. Expected JSON with refresh_token field.")
    }
    
    if (!requestData.refresh_token) {
        throw new BadRequestError("refresh_token is required")
    }
    
    try {
        // Get and validate Trakt OAuth configuration
        const traktConfig = oauthUtils.getOAuthProviderConfig("trakt")
        oauthUtils.validateProviderConfig(traktConfig, "trakt")
        
        // Construct redirect URI based on current request
        const redirectUri = oauthUtils.getOAuth2RedirectUri(e)
        
        // Make token refresh request to Trakt API
        const tokenData = oauthUtils.refreshOAuthToken(
            "https://api.trakt.tv/oauth/token",
            requestData.refresh_token,
            traktConfig.clientId,
            traktConfig.clientSecret,
            redirectUri,
            "PocketBase-Trakt-Integration"
        )
        
        // Return standardized token response
        return e.json(200, {
            access_token: tokenData.access_token,
            refresh_token: tokenData.refresh_token || requestData.refresh_token,
            expires_in: tokenData.expires_in || 7776000, // Default to 90 days
            token_type: tokenData.token_type || "Bearer",
            scope: tokenData.scope || ""
        })
        
    } catch (err) {
        console.log("Token refresh error:", err.message)
        
        // Re-throw API errors to maintain proper error responses
        if (err instanceof ApiError) {
            throw err
        }
        
        // Convert other errors to appropriate API errors
        if (err.message.includes("OAuth API error")) {
            throw new BadRequestError(err.message)
        }
        
        throw new InternalServerError("Failed to refresh Trakt token: " + err.message)
    }
    
}, $apis.requireAuth()) // Require authentication to use this endpoint
