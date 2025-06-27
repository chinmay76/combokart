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
