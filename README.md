\# HerWorld ♡



\*\*Your world. Your safety. Your freedom.\*\*



HerWorld is a mobile application concept designed to support women's safety through emergency assistance demonstrations, trusted contacts, location awareness, and tools for documenting online harassment.



Developed as a technology project for the \*\*Safety \& Accessibility\*\* track.



\## The Problem



Women and girls can face safety concerns both in physical environments and online. Access to trusted support, incident documentation, and awareness tools can help people respond to these challenges.



HerWorld brings several safety-focused tools together in one mobile application.



\## Features



\### 1. User Authentication

\- User registration and login.

\- Supabase authentication.

\- Password reset functionality.

\- Persistent login sessions.



\### 2. SOS \& Safety Support

\- SOS demonstration flow.

\- Shake detection demonstration.

\- Location retrieval with user permission.

\- Trusted contacts management.

\- Alert history.



\### 3. Location Awareness

\- Displays location information using maps.

\- Retrieves location only when requested.

\- Demonstrates a simulated live-location experience.



\### 4. HerWorld SENSE



HerWorld SENSE focuses on harassment-related support through two features:



\*\*Silent Signal\*\*

\- Provides discreet support-signal options.

\- Offers different assistance messages.

\- Allows optional location inclusion with permission.



\*\*Pattern Recognition\*\*

\- Allows users to document online harassment incidents.

\- Supports screenshot selection and private evidence storage.

\- Records incident details for later review.

\- Identifies possible repeated patterns using text similarity and frequency-based analysis.



\## Technology Stack



\- React Native

\- Expo SDK 58

\- JavaScript

\- React Navigation

\- Supabase Authentication

\- Supabase PostgreSQL Database

\- Supabase Storage

\- Expo Location

\- Expo Sensors

\- React Native Maps

\- Expo Image Picker

\- AsyncStorage



\## Important Prototype Limitations



HerWorld is a hackathon prototype. Some functions demonstrate intended workflows rather than providing real-world emergency services.



\- SOS and shake alerts are demonstrations; they do not dispatch emergency services.

\- Silent Signal records a simulated support event; it does not send real SMS or WhatsApp messages.

\- Live-location updates are simulated and do not provide continuous background tracking.

\- Pattern Recognition uses a baseline text-similarity approach, including TF-IDF and cosine similarity. It is not a trained machine-learning model.

\- The application does not replace official emergency services or professional support.



\## Getting Started



\### Requirements



\- Node.js and npm

\- Expo-compatible development environment

\- Expo Go for testing on a compatible device

\- A Supabase project



\### Installation



Clone the repository:



```bash

git clone YOUR\_GITHUB\_REPOSITORY\_URL

```



Navigate into the project:



```bash

cd herworld

```



Install dependencies:



```bash

npm install

```



\### Environment Configuration



Create a `.env` file in the project root.



Add your own Supabase project credentials:



```env

EXPO\_PUBLIC\_SUPABASE\_URL=YOUR\_SUPABASE\_PROJECT\_URL

EXPO\_PUBLIC\_SUPABASE\_ANON\_KEY=YOUR\_SUPABASE\_PUBLISHABLE\_OR\_ANON\_KEY

```



Never commit your actual `.env` file or any service-role keys.



\### Run the Application



```bash

npx expo start

```



Scan the Expo QR code using Expo Go on a compatible device.



\## Project Structure



```text

herworld/

├── assets/

├── lib/

│   └── supabase.js

├── screens/

│   ├── WelcomeScreen.js

│   ├── LoginScreen.js

│   ├── RegisterScreen.js

│   ├── DashboardScreen.js

│   ├── ContactsScreen.js

│   ├── LocationScreen.js

│   ├── SafetyTipsScreen.js

│   ├── AlertHistoryScreen.js

│   ├── ProfileScreen.js

│   ├── SettingsScreen.js

│   ├── LiveLocationDemoScreen.js

│   ├── HerWorldSenseScreen.js

│   ├── SilentSignalScreen.js

│   ├── PatternRecognitionScreen.js

│   └── PatternAnalysisScreen.js

├── App.js

├── app.json

├── package.json

└── README.md

```



\## Screenshots



Application screenshots will be added here.



\## Acknowledgements



Built with React Native, Expo, Supabase, and the open-source libraries listed in the project dependencies.





