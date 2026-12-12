&#x20;\<div align="center">

\<img src="[https://capsule-render.vercel.app/api?type=soft&color=0\:FFF0F5,50\:F3EAF8,100\:E8D8EE&height=190&section=header&text=HerWorld%20%E2%99%A1&fontSize=55&fontColor=A94E75&fontAlignY=42&desc=Your%20Space.%20Your%20Safety.%20Your%20Voice.&descSize=16&descColor=805A86&descAlignY=68](https://capsule-render.vercel.app/api?type=soft\&color=0\:FFF0F5,50\:F3EAF8,100\:E8D8EE\&height=190\&section=header\&text=HerWorld%20%E2%99%A1\&fontSize=55\&fontColor=A94E75\&fontAlignY=42\&desc=Your%20Space.%20Your%20Safety.%20Your%20Voice.\&descSize=16\&descColor=805A86\&descAlignY=68)" width="100%" alt="HerWorld banner"/>

\<br/>

A women-focused mobile safety application bringing together personal safety tools, trusted contacts, and digital harassment awareness.

\<br/>

\<img src="[https://img.shields.io/badge/REACT%20NATIVE-D76D91?style=for-the-badge&logo=react&logoColor=white](https://img.shields.io/badge/REACT%20NATIVE-D76D91?style=for-the-badge\&logo=react\&logoColor=white)" /> \<img src="[https://img.shields.io/badge/EXPO-9B7BB5?style=for-the-badge&logo=expo&logoColor=white](https://img.shields.io/badge/EXPO-9B7BB5?style=for-the-badge\&logo=expo\&logoColor=white)" /> \<img src="[https://img.shields.io/badge/SUPABASE-72A98D?style=for-the-badge&logo=supabase&logoColor=white](https://img.shields.io/badge/SUPABASE-72A98D?style=for-the-badge\&logo=supabase\&logoColor=white)" /> \<img src="[https://img.shields.io/badge/SAFETY%20%26%20ACCESSIBILITY-E8B4C8?style=for-the-badge](https://img.shields.io/badge/SAFETY%20%26%20ACCESSIBILITY-E8B4C8?style=for-the-badge)" />

\<br/>\<br/>

[About](#-about-herworld) · [Features](#-features) · [HerWorld SENSE](#-herworld-sense) · [Tech Stack](#-technology-stack) · [Setup](#-getting-started)

\</div>

---

\<h2 align="center">✿ ABOUT HERWORLD\</h2>

HerWorld is a mobile application focused on women's safety and digital well-being. It brings together essential safety tools, location awareness, trusted contacts, and digital harassment documentation in one accessible space.

The idea is simple: create a supportive digital space where users can record incidents, access safety features, and become more aware of recurring patterns of online harassment.

\<table> \<tr> \<td align="center" width="50%">

**♡ Personal Safety**

Tools for safety alerts, trusted contacts, and location awareness.

\</td>
\<td align="center" width="50%">

**✿ Digital Well-being**

Tools to document online harassment and explore recurring patterns.

\</td>
\</tr>
\</table>

---

\<h2 align="center">♡ FEATURES\</h2>

\<table>
\<tr>
\<td width="50%" valign="top">

\<h3>♡ SOS Demo\</h3>

Records a safety alert with available location information.

\<h3>✿ Shake Detection\</h3>

Detects a shaking gesture and asks for confirmation before recording a demo alert.

\<h3>♡ Trusted Contacts\</h3>

Save and manage trusted contacts through your account.

\<h3>✿ Location Awareness\</h3>

Access device location with user permission.

\</td> \<td width="50%" valign="top">

\<h3>♡ Alert History\</h3>

Review previously recorded safety alerts.

\<h3>✿ Authentication\</h3>

Register, log in, and manage your account.

\<h3>♡ Screenshot Documentation\</h3>

Attach screenshots when documenting online harassment incidents.

\<h3>✿ Pattern Analysis\</h3>

Explore similarities between recorded incidents using text-based analysis.

\</td>
\</tr>
\</table>

---

\<h2 align="center">✧ HERWORLD SENSE\</h2>

HerWorld SENSE is a dedicated section focused on discreet support and online harassment awareness.

\<table> \<tr> \<td align="center" width="33%">

\<h3>♡ Silent Signal\</h3>

Choose a discreet support message and record a signal event with available location information.

\</td>
\<td align="center" width="33%">

\<h3>✿ Pattern Recognition\</h3>

Document online harassment incidents with descriptions and screenshot attachments.

\</td>
\<td align="center" width="33%">

\<h3>♡ Pattern Analysis\</h3>

Compare incident descriptions to explore potential similarities and repeated patterns.

\</td>
\</tr>
\</table>

---

\<h2 align="center">✿ TECHNOLOGY STACK\</h2>

\<div align="center">

|     Technology    | Purpose                               |
| :---------------: | ------------------------------------- |
|    React Native   | Mobile application development        |
|        Expo       | Development and device testing        |
|     JavaScript    | Application logic                     |
|      Supabase     | Authentication, database, and storage |
|  React Navigation | Screen navigation                     |
|   Expo Location   | Location access                       |
|    Expo Sensors   | Shake detection                       |
| React Native Maps | Map display                           |
| Expo Image Picker | Screenshot selection                  |
|    AsyncStorage   | Local session storage                 |

\</div>

---

\<h2 align="center">♡ APPLICATION PREVIEW\</h2>

\<div align="center">

*Screenshots coming soon.*

Add your app screenshots inside a `screenshots` folder and update the image paths below.

\</div>

\<table>
\<tr>
\<td align="center" width="50%">

**Dashboard**

\<img src="screenshots/dashboard.png" width="220" alt="HerWorld dashboard"/>

\</td>
\<td align="center" width="50%">

**HerWorld SENSE**

\<img src="screenshots/herworld-sense.png" width="220" alt="HerWorld SENSE screen"/>

\</td>
\</tr>
\<tr>
\<td align="center" width="50%">

**Silent Signal**

\<img src="screenshots/silent-signal.png" width="220" alt="Silent Signal screen"/>

\</td>
\<td align="center" width="50%">

**Pattern Recognition**

\<img src="screenshots/pattern-recognition.png" width="220" alt="Pattern Recognition screen"/>

\</td>
\</tr>
\</table>

---

\<h2 align="center">✧ GETTING STARTED\</h2>

### 1. Clone the repository

```bash
git clone https://github.com/amanfatima204-svg/HerWorld.git
```

### 2. Navigate to the project

```bash
cd HerWorld
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_project_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_or_publishable_key
```

Use your own Supabase project credentials. Do not upload your actual `.env` file to GitHub.

### 5. Start the application

```bash
npx expo start
```

Open the project using Expo Go on a compatible device.

---

\<h2 align="center">♡ PROJECT STRUCTURE\</h2>

```text
HerWorld/
│
├── assets/
├── lib/
│   └── supabase.js
│
├── screens/
│   ├── WelcomeScreen.js
│   ├── LoginScreen.js
│   ├── RegisterScreen.js
│   ├── DashboardScreen.js
│   ├── ContactsScreen.js
│   ├── LocationScreen.js
│   ├── AlertHistoryScreen.js
│   ├── SafetyTipsScreen.js
│   ├── HerWorldSenseScreen.js
│   ├── SilentSignalScreen.js
│   ├── PatternRecognitionScreen.js
│   └── PatternAnalysisScreen.js
│
├── App.js
├── app.json
├── package.json
└── README.md
```

---

\<h2 align="center">✿ PRIVACY & SECURITY\</h2>

- Supabase credentials are configured through environment variables.
- The `.env` file is excluded from version control.
- Database access is protected through Row Level Security policies.
- Location access depends on device permissions.
- Incident screenshots are stored in a private storage bucket.

---

\<h2 align="center">♡ PROTOTYPE LIMITATIONS\</h2>

HerWorld is currently a prototype.

- SOS and Silent Signal events are recorded as demo events; they do not contact emergency services.
- SMS, WhatsApp, and other external message delivery are not implemented.
- Map movement is simulated; continuous live tracking is not provided.
- Pattern Analysis uses text-based similarity techniques, not a trained machine-learning model.

**HerWorld is not a replacement for emergency services.**

---

\<h2 align="center">✧ ACKNOWLEDGEMENTS\</h2>

Built with open-source technologies and development tools:

React Native · Expo · Supabase · React Navigation · Expo Location · Expo Sensors · React Native Maps · Expo Image Picker · AsyncStorage

---

\<div align="center">

\<img src="[https://capsule-render.vercel.app/api?type=soft&color=0\:FFF0F5,50\:F3EAF8,100\:E8D8EE&height=110&section=footer&text=Made%20with%20%E2%99%A1&fontSize=27&fontColor=A94E75](https://capsule-render.vercel.app/api?type=soft\&color=0\:FFF0F5,50\:F3EAF8,100\:E8D8EE\&height=110\&section=footer\&text=Made%20with%20%E2%99%A1\&fontSize=27\&fontColor=A94E75)" width="100%" alt="Made with love"/>

**HerWorld — Your Space. Your Safety. Your Voice.**

\</div>
