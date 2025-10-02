/**
 * OAuth Utilities Module
 * Provides helper functions for OAuth provider configuration management
 */

/**
 * Retrieves OAuth provider configuration from PocketBase database
 * @param {string} providerName - The name of the OAuth provider (e.g., "trakt", "google", "github")
 * @returns {Object|null} Provider configuration object containing clientId, clientSecret, etc., or null if not found
 * @throws {Error} If database query fails
 * 
 * @example
 * const traktConfig = getOAuthProviderConfig("trakt");
 * if (traktConfig) {
 *   console.log("Client ID:", traktConfig.clientId);
 *   console.log("Client Secret:", traktConfig.clientSecret);
 * }
 */
function getOAuthProviderConfig(providerName) {
    try {
        const configResult = new DynamicModel({
            oauth_providers: ""
        })
        
        $app.db()
            .newQuery("SELECT json_extract(options, '$.oauth2.providers') AS oauth_providers FROM _collections WHERE id = '_pb_users_auth_' LIMIT 1")
            .one(configResult)
        
        const providers = JSON.parse(configResult.oauth_providers)
        const providerConfig = providers.find(provider => provider.name === providerName)
        
        return providerConfig || null
    } catch (err) {
        throw new Error(`Failed to retrieve ${providerName} OAuth configuration: ${err.message}`)
    }
}

/**
 * Validates that a provider configuration contains required OAuth fields
 * @param {Object|null} providerConfig - The provider configuration object
 * @param {string} providerName - The name of the provider for error messages
 * @throws {Error} If configuration is missing or invalid
 * 
 * @example
 * const traktConfig = getOAuthProviderConfig("trakt");
 * validateProviderConfig(traktConfig, "trakt");
 */
function validateProviderConfig(providerConfig, providerName) {
    if (!providerConfig) {
        throw new Error(`${providerName} OAuth provider not found in configuration`)
    }
    
    if (!providerConfig.clientId || !providerConfig.clientSecret) {
        throw new Error(`${providerName} OAuth configuration is missing required fields (clientId and/or clientSecret)`)
    }
}

/**
 * Constructs the OAuth2 redirect URI based on the current request
 * @param {Object} requestEvent - The PocketBase request event object
 * @returns {string} The complete redirect URI
 * 
 * @example
 * const redirectUri = getOAuth2RedirectUri(e);
 * // Returns: "https://yourdomain.com/api/oauth2-redirect"
 */
function getOAuth2RedirectUri(requestEvent) {
    return requestEvent.request.url.scheme + "://" + requestEvent.request.url.host + "/api/oauth2-redirect"
}

/**
 * Makes an OAuth token refresh request to the specified provider
 * @param {string} tokenUrl - The provider's token endpoint URL
 * @param {string} refreshToken - The refresh token to exchange
 * @param {string} clientId - The OAuth client ID
 * @param {string} clientSecret - The OAuth client secret
 * @param {string} redirectUri - The redirect URI used in the original OAuth flow
 * @param {string} [userAgent="PocketBase-OAuth-Integration"] - User agent string for the request
 * @param {number} [timeout=30] - Request timeout in seconds
 * @returns {Object} The parsed JSON response from the token endpoint
 * @throws {Error} If the request fails or returns an error
 * 
 * @example
 * const tokenData = refreshOAuthToken(
 *   "https://api.trakt.tv/oauth/token",
 *   refreshToken,
 *   clientId,
 *   clientSecret,
 *   redirectUri
 * );
 * console.log("New access token:", tokenData.access_token);
 */
function refreshOAuthToken(tokenUrl, refreshToken, clientId, clientSecret, redirectUri, userAgent = "PocketBase-OAuth-Integration", timeout = 30) {
    const tokenRequestBody = {
        "refresh_token": refreshToken,
        "client_id": clientId,
        "client_secret": clientSecret,
        "redirect_uri": redirectUri,
        "grant_type": "refresh_token"
    }
    
    const response = $http.send({
        url: tokenUrl,
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "User-Agent": userAgent
        },
        body: JSON.stringify(tokenRequestBody),
        timeout: timeout
    })
    
    if (response.statusCode !== 200) {
        // Parse error response if possible
        let errorMessage = "Failed to refresh token"
        try {
            const errorData = JSON.parse(response.raw)
            if (errorData.error_description) {
                errorMessage = errorData.error_description
            } else if (errorData.error) {
                errorMessage = errorData.error
            }
        } catch (parseErr) {
            // Use default error message
        }
        
        throw new Error(`OAuth API error (${response.statusCode}): ${errorMessage}`)
    }
    
    const tokenData = JSON.parse(response.raw)
    
    if (!tokenData.access_token) {
        throw new Error("Invalid response from OAuth provider - missing access_token")
    }
    
    return tokenData
}

module.exports = {
    getOAuthProviderConfig,
    validateProviderConfig,
    getOAuth2RedirectUri,
    refreshOAuthToken
}
