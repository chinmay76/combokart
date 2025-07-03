# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Optional: Logistics Integration (Shiprocket)

This project includes an optional integration with Shiprocket for order tracking.

### Setup

1.  **Get API Key**: Log in to your [Shiprocket Dashboard](https://app.shiprocket.in/). Navigate to `Settings` > `API`. If you don't have one, create a new API user. Copy the generated API key.

2.  **Set Environment Variable**: Create a new file named `.env.local` in the root of the project (if it doesn't exist). Add your API key to this file:

    ```
    SHIPROCKET_API_KEY=your-api-key-here
    ```

3.  **Restart your server**: After adding the environment variable, restart your development server for the changes to take effect.

If `SHIPROCKET_API_KEY` is not provided, the application will automatically fall back to using dummy data for order tracking, so you can still test the feature flow.

## Optional: Google Maps Integration

To display a map on the order tracking page, you'll need a Google Maps API key.

### Setup

1.  **Get API Key**: Go to the [Google Cloud Console](https://console.cloud.google.com/). Create a new project and enable the **Maps JavaScript API**. Under "Credentials", create a new API key.

2.  **Set Environment Variable**: Add the API key to your `.env.local` file:

    ```
    NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-google-maps-api-key-here
    ```
    
    **Important**: The variable name must start with `NEXT_PUBLIC_` for it to be accessible in the browser.

3.  **Restart your server**: After adding the environment variable, restart your development server for the changes to take effect.
